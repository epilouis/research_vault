<?php
require_once 'includes/auth-check.php';
require_once 'includes/comment_reports.php';

if ($role !== 'admin') {
    header('Location: dashboard.php');
    exit;
}

if (!rv_ensure_comment_reports_table($conn)) {
    die('Comment reporting is not configured. Run comment_reports.sql in phpMyAdmin first.');
}

$message = '';
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();
    $reportId = (int)($_POST['report_id'] ?? 0);
    $action = $_POST['action'] ?? '';
    $adminId = (int)$_SESSION['user_id'];

    $lookup = $conn->prepare('SELECT comment_id FROM comment_reports WHERE id = ?');
    $lookup->bind_param('i', $reportId);
    $lookup->execute();
    $reportRow = $lookup->get_result()->fetch_assoc();
    $lookup->close();

    if (!$reportRow) {
        $error = 'Report not found.';
    } elseif (in_array($action, ['resolve', 'dismiss'], true)) {
        $newStatus = $action === 'resolve' ? 'resolved' : 'dismissed';
        $stmt = $conn->prepare('UPDATE comment_reports SET status = ?, reviewed_by = ?, reviewed_at = NOW() WHERE id = ?');
        $stmt->bind_param('sii', $newStatus, $adminId, $reportId);
        $stmt->execute();
        $stmt->close();
        $message = $newStatus === 'resolved' ? 'Report marked as resolved.' : 'Report dismissed.';
    } elseif ($action === 'delete_comment') {
        $commentId = (int)$reportRow['comment_id'];
        $conn->begin_transaction();
        try {
            $delete = $conn->prepare('UPDATE comments SET is_deleted = TRUE, deleted_at = NOW() WHERE id = ?');
            $delete->bind_param('i', $commentId);
            $delete->execute();
            $delete->close();

            $resolve = $conn->prepare("UPDATE comment_reports SET status = 'resolved', reviewed_by = ?, reviewed_at = NOW() WHERE comment_id = ? AND status = 'pending'");
            $resolve->bind_param('ii', $adminId, $commentId);
            $resolve->execute();
            $resolve->close();
            $conn->commit();
            $message = 'Comment removed and related reports resolved.';
        } catch (Throwable $e) {
            $conn->rollback();
            error_log('Admin comment moderation error: ' . $e->getMessage());
            $error = 'Could not remove the comment.';
        }
    }
}

$status = $_GET['status'] ?? 'pending';
if (!in_array($status, ['pending', 'resolved', 'dismissed', 'all'], true)) {
    $status = 'pending';
}
$where = $status === 'all' ? '' : ' WHERE cr.status = ?';
$sql = "SELECT cr.*, c.comment, c.created_at AS comment_created_at,
               CONCAT_WS(' ', reporter.first_name, NULLIF(reporter.middle_name,''), reporter.last_name) AS reporter_name,
               reporter.email AS reporter_email,
               CONCAT_WS(' ', author.first_name, NULLIF(author.middle_name,''), author.last_name) AS comment_author,
               parent.comment AS parent_comment,
               CONCAT_WS(' ', parent_author.first_name, NULLIF(parent_author.middle_name,''), parent_author.last_name) AS parent_author,
               (SELECT COUNT(*) FROM comments child WHERE child.parent_id=c.id AND (child.is_deleted=FALSE OR child.is_deleted IS NULL)) AS reply_count,
               (SELECT COUNT(*) FROM comment_reactions rr WHERE rr.comment_id=c.id AND rr.reaction_type='like') AS like_count,
               (SELECT COUNT(*) FROM comment_reactions rr WHERE rr.comment_id=c.id AND rr.reaction_type='dislike') AS dislike_count,
               r.title AS research_title, r.doi
        FROM comment_reports cr
        JOIN comments c ON c.id = cr.comment_id
        JOIN users reporter ON reporter.id = cr.reporter_id
        JOIN users author ON author.id = c.user_id
        LEFT JOIN comments parent ON parent.id=c.parent_id
        LEFT JOIN users parent_author ON parent_author.id=parent.user_id
        JOIN researches r ON r.id = c.research_id" . $where . "
        ORDER BY CASE cr.status WHEN 'pending' THEN 0 ELSE 1 END, cr.created_at DESC";
$stmt = $conn->prepare($sql);
if ($status !== 'all') {
    $stmt->bind_param('s', $status);
}
$stmt->execute();
$reports = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
$stmt->close();

function rv_report_reply_preview(mysqli $conn, int $commentId): array {
    $out=[];
    $stmt=$conn->prepare("SELECT c.comment,c.created_at,CONCAT_WS(' ',u.first_name,NULLIF(u.middle_name,''),u.last_name) author FROM comments c JOIN users u ON u.id=c.user_id WHERE c.parent_id=? AND (c.is_deleted=FALSE OR c.is_deleted IS NULL) ORDER BY c.created_at ASC LIMIT 3");
    $stmt->bind_param('i',$commentId);$stmt->execute();$res=$stmt->get_result();while($row=$res->fetch_assoc())$out[]=$row;$stmt->close();return $out;
}

$pendingCount = rv_pending_comment_report_count($conn);
$countSql = "SELECT
    SUM(status='resolved') AS resolved_count,
    SUM(status='dismissed') AS dismissed_count,
    COUNT(*) AS total_count
    FROM comment_reports";
$countRow = $conn->query($countSql)->fetch_assoc();
$resolvedCount = (int)($countRow['resolved_count'] ?? 0);
$dismissedCount = (int)($countRow['dismissed_count'] ?? 0);
$totalCount = (int)($countRow['total_count'] ?? 0);
$csrf = rv_csrf_token();
?>
<!doctype html>
<html lang="en" data-theme="light">
<head>
<script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Comment Reports</title>
<script>
(function(){
    const saved = localStorage.getItem('theme');
    const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', saved || preferred);
})();
</script>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap">
<style>
:root{
    --primary-purple:#7C3AED;--secondary-purple:#8B5CF6;--accent-yellow:#FBBF24;
    --bg-color:#FAFAFA;--card-bg:#fff;--text-primary:#1F2937;--text-secondary:#6B7280;
    --border-color:#E5E7EB;--hover-color:#F3F4F6;--shadow-color:rgba(0,0,0,.09);
}
[data-theme="dark"]{
    --bg-color:#0F172A;--card-bg:#1E293B;--text-primary:#F8FAFC;--text-secondary:#CBD5E1;
    --border-color:#374151;--hover-color:#334155;--shadow-color:rgba(0,0,0,.28);
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:'Inter',sans-serif;background:var(--bg-color);color:var(--text-primary)}
body{overflow-x:hidden}.app-container{display:flex;min-height:100vh}.right-panel{flex:1;margin-left:18rem;padding:2rem;background:var(--bg-color);min-height:100vh}
.main-heading{font-size:2rem;font-weight:700;margin:0;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));-webkit-background-clip:text;background-clip:text;color:transparent}
.muted{color:var(--text-secondary)}
.glass-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px var(--shadow-color);border-color:rgba(124,58,237,.55)}
.analytics-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin-bottom:1.5rem}
.analytics-card{background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:1.15rem;box-shadow:0 2px 8px var(--shadow-color);display:flex;align-items:center;gap:.9rem}
.analytics-icon{width:2.8rem;height:2.8rem;border-radius:.8rem;display:flex;align-items:center;justify-content:center;font-size:1.35rem;background:linear-gradient(135deg,rgba(124,58,237,.16),rgba(251,191,36,.18))}
.analytics-value{font-size:1.45rem;font-weight:800;line-height:1}.analytics-label{font-size:.78rem;color:var(--text-secondary);margin-top:.28rem}
.filter-bar{display:flex;flex-wrap:wrap;gap:.55rem;padding:.75rem;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;margin-bottom:1.4rem;box-shadow:0 2px 8px var(--shadow-color)}
.filter-btn:hover{transform:translateY(-1px);border-color:var(--primary-purple)}.filter-btn.active{color:#fff;background:linear-gradient(135deg,var(--primary-purple),var(--secondary-purple));border-color:transparent;box-shadow:0 5px 14px rgba(124,58,237,.22)}
.report-card{padding:1.25rem 1.35rem;margin-bottom:1rem}.report-top{display:flex;justify-content:space-between;gap:1rem}.report-content{min-width:0;flex:1}
.badges{display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:.75rem}.badge{display:inline-flex;align-items:center;padding:.34rem .62rem;border-radius:999px;font-size:.72rem;font-weight:750}.badge-reason{background:rgba(124,58,237,.13);color:#7c3aed}.badge-pending{background:rgba(245,158,11,.16);color:#d97706}.badge-resolved{background:rgba(34,197,94,.15);color:#16a34a}.badge-dismissed{background:rgba(100,116,139,.16);color:#64748b}
[data-theme="dark"] .badge-reason{color:#c4b5fd}[data-theme="dark"] .badge-pending{color:#fbbf24}[data-theme="dark"] .badge-resolved{color:#86efac}[data-theme="dark"] .badge-dismissed{color:#cbd5e1}
.research-title{font-weight:750;font-size:1.05rem;color:var(--text-primary);margin:0}.meta{font-size:.8rem;color:var(--text-secondary);margin-top:.25rem}.comment-box{margin-top:.85rem;padding:1rem;border-radius:.8rem;background:var(--hover-color);border-left:4px solid var(--primary-purple);white-space:pre-wrap;line-height:1.6;color:var(--text-primary)}
.thread-context{margin-top:.8rem;padding:.85rem;border-radius:.8rem;border:1px solid var(--border-color);background:var(--card-bg)}.thread-context-title{font-size:.78rem;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.06em}.context-item{margin-top:.65rem;padding:.65rem .75rem;border-radius:.7rem;background:var(--hover-color)}.context-item.reply{border-left:3px solid var(--accent-yellow)}.context-item span{font-size:.72rem;font-weight:800;color:var(--text-secondary)}.context-item p{margin:.25rem 0 0;font-size:.84rem;line-height:1.45}.context-meta{margin:.65rem 0;font-size:.78rem;color:var(--text-secondary);font-weight:700}
.report-details{margin-top:.8rem;padding:.72rem .85rem;border-radius:.7rem;background:rgba(251,191,36,.09);border:1px solid rgba(251,191,36,.24);font-size:.86rem}.report-footer{display:flex;flex-wrap:wrap;align-items:center;gap:.7rem;margin-top:.85rem}.research-link{font-size:.82rem;font-weight:700;color:#7c3aed;text-decoration:none}.research-link:hover{text-decoration:underline}[data-theme="dark"] .research-link{color:#c4b5fd}
.alert{padding:.9rem 1rem;border-radius:.8rem;margin-bottom:1rem;border:1px solid}.alert-success{background:rgba(34,197,94,.1);border-color:rgba(34,197,94,.25);color:#15803d}.alert-error{background:rgba(239,68,68,.1);border-color:rgba(239,68,68,.25);color:#b91c1c}[data-theme="dark"] .alert-success{color:#86efac}[data-theme="dark"] .alert-error{color:#fca5a5}
.empty-state{text-align:center;padding:3.5rem 1rem}.empty-state .icon{font-size:2.4rem;margin-bottom:.65rem}.empty-state h3{margin:.2rem 0;font-size:1.05rem}.empty-state p{margin:.3rem 0;color:var(--text-secondary);font-size:.86rem}
#themeToggle{position:fixed;right:1.25rem;bottom:1.25rem;z-index:1200;width:3rem;height:3rem;border:0;border-radius:999px;color:#fff;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));box-shadow:0 5px 18px rgba(124,58,237,.3);cursor:pointer;font-size:1.05rem}
@media(max-width:1000px){.analytics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.right-panel{padding:1.25rem}}
@media(max-width:900px){.right-panel{margin-left:0;padding-top:4.5rem}}
@media(max-width:700px){.analytics-grid{grid-template-columns:1fr 1fr}.report-top{flex-direction:column}.actions{width:100%;display:grid;grid-template-columns:1fr 1fr}.actions form:last-child{grid-column:1/-1}.main-heading{font-size:1.65rem}}
@media(max-width:480px){.analytics-grid{grid-template-columns:1fr}.actions{display:flex}.right-panel{padding-left:.85rem;padding-right:.85rem}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<button id="themeToggle" type="button" aria-label="Toggle theme">🌙</button>
<div class="app-container">
    <?php include 'includes/sidebar.php'; ?>
    <main class="right-panel" id="main-content">
        <div class="max-w-7xl mx-auto" id="rvReportsApp">
            <header class="mb-6">
                <p class="text-sm font-semibold muted mb-1">Admin moderation</p>
                <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                    <div>
                        <h1 class="main-heading">🚩 Comment Reports</h1>
                        <p class="muted mt-2 text-sm">Review reported comments and keep ResearchVault discussions useful and respectful.</p>
                    </div>
                    <a href="adminpanel.php" class="filter-btn">← Admin Panel</a>
                </div>
            </header>

            <section class="analytics-grid" aria-label="Comment report statistics">
                <div class="analytics-card"><div class="analytics-icon">⏳</div><div><div class="analytics-value"><?= $pendingCount; ?></div><div class="analytics-label">Pending reports</div></div></div>
                <div class="analytics-card"><div class="analytics-icon">✅</div><div><div class="analytics-value"><?= $resolvedCount; ?></div><div class="analytics-label">Resolved</div></div></div>
                <div class="analytics-card"><div class="analytics-icon">↩️</div><div><div class="analytics-value"><?= $dismissedCount; ?></div><div class="analytics-label">Dismissed</div></div></div>
                <div class="analytics-card"><div class="analytics-icon">📋</div><div><div class="analytics-value"><?= $totalCount; ?></div><div class="analytics-label">Total reports</div></div></div>
            </section>

            <?php if ($message): ?><div class="alert alert-success">✅ <?= htmlspecialchars($message); ?></div><?php endif; ?>
            <?php if ($error): ?><div class="alert alert-error">⚠️ <?= htmlspecialchars($error); ?></div><?php endif; ?>

            <nav class="filter-bar" aria-label="Filter reports">
                <?php foreach (['pending'=>'⏳ Pending','resolved'=>'✅ Resolved','dismissed'=>'↩️ Dismissed','all'=>'📋 All'] as $key=>$label): ?>
                    <a href="?status=<?= urlencode($key); ?>" data-rv-report-filter class="filter-btn<?= $status === $key ? ' active' : ''; ?>"><?= htmlspecialchars($label); ?></a>
                <?php endforeach; ?>
            </nav>

            <section>
                <?php if (!$reports): ?>
                    <div class="glass-card empty-state">
                        <div class="icon">✨</div>
                        <h3>No reports here</h3>
                        <p>There are currently no <?= htmlspecialchars($status === 'all' ? '' : $status); ?> comment reports to review.</p>
                    </div>
                <?php endif; ?>

                <?php foreach ($reports as $report): ?>
                    <?php
                        $statusClass = $report['status'] === 'pending' ? 'badge-pending' : ($report['status'] === 'resolved' ? 'badge-resolved' : 'badge-dismissed');
                        $reporter = trim((string)$report['reporter_name']) !== '' ? $report['reporter_name'] : $report['reporter_email'];
                    ?>
                    <article class="glass-card report-card">
                        <div class="report-top">
                            <div class="report-content">
                                <div class="badges">
                                    <span class="badge badge-reason">🚩 <?= htmlspecialchars(ucfirst($report['reason'])); ?></span>
                                    <span class="badge <?= $statusClass; ?>"><?= htmlspecialchars(ucfirst($report['status'])); ?></span>
                                </div>
                                <h2 class="research-title"><?= htmlspecialchars($report['research_title']); ?></h2>
                                <p class="meta">Comment by <?= htmlspecialchars($report['comment_author']); ?> · posted <?= htmlspecialchars($report['comment_created_at']); ?></p>
                                <div class="comment-box"><?= htmlspecialchars($report['comment']); ?></div>
                                <?php $replyPreview=rv_report_reply_preview($conn,(int)$report['comment_id']); ?>
                                <div class="thread-context">
                                    <div class="thread-context-title">🧵 Discussion context</div>
                                    <?php if(!empty($report['parent_comment'])):?><div class="context-item"><span>Parent comment · <?= htmlspecialchars((string)$report['parent_author']) ?></span><p><?= nl2br(htmlspecialchars((string)$report['parent_comment'])) ?></p></div><?php endif; ?>
                                    <div class="context-meta">👍 <?= (int)$report['like_count'] ?> · 👎 <?= (int)$report['dislike_count'] ?> · 💬 <?= (int)$report['reply_count'] ?> repl<?= (int)$report['reply_count']===1?'y':'ies' ?></div>
                                    <?php foreach($replyPreview as $rp):?><div class="context-item reply"><span>Reply · <?= htmlspecialchars((string)$rp['author']) ?></span><p><?= nl2br(htmlspecialchars((string)$rp['comment'])) ?></p></div><?php endforeach; ?>
                                    <a class="research-link" href="research.php?doi=<?= urlencode((string)$report['doi']) ?>#comment-<?= (int)$report['comment_id'] ?>">Open full discussion →</a>
                                </div>

                                <?php if (!empty($report['details'])): ?>
                                    <div class="report-details"><strong>Reporter note:</strong> <?= htmlspecialchars($report['details']); ?></div>
                                <?php endif; ?>

                                <div class="report-footer">
                                    <span class="meta">Reported by <?= htmlspecialchars($reporter); ?> · <?= htmlspecialchars($report['created_at']); ?></span>
                                    <a class="research-link" href="research.php?doi=<?= urlencode($report['doi']); ?>">Open research →</a>
                                </div>
                            </div>

                            <?php if ($report['status'] === 'pending'): ?>
                                <div class="actions" aria-label="Moderation actions">
                                    <form method="post" data-rv-moderation-form>
                                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf); ?>">
                                        <input type="hidden" name="report_id" value="<?= (int)$report['id']; ?>">
                                        <button name="action" value="resolve" class="action-btn resolve">✓ Resolve</button>
                                    </form>
                                    <form method="post" data-rv-moderation-form>
                                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf); ?>">
                                        <input type="hidden" name="report_id" value="<?= (int)$report['id']; ?>">
                                        <button name="action" value="dismiss" class="action-btn dismiss">Dismiss</button>
                                    </form>
                                    <form method="post" data-rv-moderation-form data-confirm="Remove this comment? This will also resolve its pending reports.">
                                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf); ?>">
                                        <input type="hidden" name="report_id" value="<?= (int)$report['id']; ?>">
                                        <button name="action" value="delete_comment" class="action-btn remove">🗑 Remove</button>
                                    </form>
                                </div>
                            <?php endif; ?>
                        </div>
                    </article>
                <?php endforeach; ?>
            </section>
        </div>
    </main>
</div>
<script>
(function(){
    const btn = document.getElementById('themeToggle');
    function sync(){
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    sync();
    btn.addEventListener('click', function(){
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        sync();
    });
})();
</script>
<script id="rv-reports-async-v1">
(function(){
 async function load(url,options,push){
   const result=await RVUX.fetchDocument(url,options);const next=result.doc.querySelector('#rvReportsApp');const cur=document.getElementById('rvReportsApp');if(!next||!cur)throw new Error('Could not refresh moderation results.');
   const msgEl=next.querySelector('.alert-success');const msg=msgEl?.textContent.replace(/^✅\s*/,'').trim();if(msgEl)msgEl.remove();const err=next.querySelector('.alert-error')?.textContent.replace(/^⚠️\s*/,'').trim();
   const y=window.scrollY;cur.replaceWith(next);window.scrollTo({top:y,behavior:'auto'});if(push)history.pushState({},'',url);if(msg||err)RVUX.toast(err||msg,err?'error':'success');
 }
 document.addEventListener('submit',async function(e){const form=e.target.closest('form[data-rv-moderation-form]');if(!form)return;e.preventDefault();const submitter=e.submitter;if(!submitter||form.dataset.rvSubmitting==='1')return;const confirmText=form.dataset.confirm;if(confirmText&&!await RVUX.confirm({title:'Confirm moderation action',message:confirmText,confirmText:'Continue',tone:/remove|delete/i.test(confirmText)?'danger':'default'}))return;form.dataset.rvSubmitting='1';RVUX.setBusy(form,true,submitter);try{await load(window.location.href,{method:'POST',body:RVUX.formData(form,submitter)},false);}catch(err){console.error(err);RVUX.toast(err?.message||'Moderation action failed.','error');}finally{form.dataset.rvSubmitting='0';RVUX.setBusy(form,false,submitter);}});
 document.addEventListener('click',async function(e){const a=e.target.closest('a[data-rv-report-filter]');if(!a)return;e.preventDefault();try{await load(a.href,{},true);}catch(err){RVUX.toast('Could not load that report filter.','error');}});
 window.addEventListener('popstate',()=>load(window.location.href,{},false).catch(()=>{}));
})();
</script>
</body>
</html>
