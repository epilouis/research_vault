<?php
require_once 'includes/auth-check.php';
require_once 'includes/submissions.php';

if ($role !== 'student') { header('Location: dashboard.php'); exit; }
if (!rv_ensure_submission_schema($conn)) { http_response_code(500); exit('Run student_submissions.sql first.'); }

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_draft'])) {
    rv_require_csrf();
    $id = (int)($_POST['submission_id'] ?? 0);
    $stmt = $conn->prepare("SELECT pdf_path FROM research_submissions WHERE id=? AND student_id=? AND status='draft' LIMIT 1");
    $stmt->bind_param('ii', $id, $user_id);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    if ($row) {
        $versions = $conn->prepare('SELECT pdf_path FROM research_submission_versions WHERE submission_id=?');
        $versions->bind_param('i', $id); $versions->execute(); $res=$versions->get_result();
        $paths=[]; while($v=$res->fetch_assoc()) $paths[]=(string)$v['pdf_path']; $versions->close();
        if (!empty($row['pdf_path'])) $paths[]=(string)$row['pdf_path'];
        $del = $conn->prepare("DELETE FROM research_submissions WHERE id=? AND student_id=? AND status='draft'");
        $del->bind_param('ii', $id, $user_id); $del->execute(); $del->close();
        $deleteVersions = $conn->prepare('DELETE FROM research_submission_versions WHERE submission_id = ?');
        $deleteVersions->bind_param('i', $id); $deleteVersions->execute(); $deleteVersions->close();
        $deleteEvents = $conn->prepare('DELETE FROM research_submission_events WHERE submission_id = ?');
        $deleteEvents->bind_param('i', $id); $deleteEvents->execute(); $deleteEvents->close();
        foreach (array_unique($paths) as $path) { $abs=rv_submission_pdf_absolute_path($path); if($abs) @unlink($abs); }
        header('Location: my_submissions.php?deleted=1'); exit;
    }
}

$stmt = $conn->prepare('SELECT id, title, strand, year, status, updated_at, review_notes, pdf_path, published_research_id FROM research_submissions WHERE student_id=? ORDER BY updated_at DESC, id DESC');
$stmt->bind_param('i', $user_id); $stmt->execute(); $result=$stmt->get_result(); $submissions=$result->fetch_all(MYSQLI_ASSOC); $stmt->close();
$counts=['draft'=>0,'pending'=>0,'revision_required'=>0,'approved'=>0,'rejected'=>0]; foreach($submissions as $s){if(isset($counts[$s['status']]))$counts[$s['status']]++;}
?>
<!doctype html><html lang="en" data-theme="light"><head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>ResearchVault — My Submissions</title><link rel="stylesheet" href="assets/submission-workflow.css"><script src="assets/submission-workflow.js" defer></script><link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head><body>
<div class="app-container"><?php include 'includes/sidebar.php'; ?><main class="right-panel"><div class="rv-page">
<header class="rv-header"><div><div class="rv-eyebrow">Student Workspace</div><h1 class="rv-title">My Research Submissions</h1><p class="rv-subtitle">Track drafts, reviewer feedback, revisions, and approved papers from one place.</p></div><a href="student_submit_research.php" class="rv-btn primary">➕ New Submission</a></header>
<?php if(isset($_GET['submitted'])):?><div class="rv-alert success">Research submitted successfully. It is now waiting for administrator review.</div><?php endif;?>
<?php if(isset($_GET['deleted'])):?><div class="rv-alert success">Draft deleted.</div><?php endif;?>
<?php if(isset($_GET['locked'])):?><div class="rv-alert info">That submission is locked while under review or after a final decision.</div><?php endif;?>
<div class="rv-grid" style="margin-bottom:1rem">
<?php foreach([['Drafts','draft','📝'],['Pending','pending','🟡'],['Revision','revision_required','🔄'],['Approved','approved','✅']] as $item): ?><div class="rv-card rv-stat"><span><?= $item[2].' '.$item[0] ?></span><strong><?= (int)$counts[$item[1]] ?></strong></div><?php endforeach; ?>
</div>
<div class="rv-card"><div class="rv-kicker"><h2 class="rv-section-title" style="margin:0">Submission History</h2><span class="rv-mini"><?= count($submissions) ?> total</span></div>
<?php if(!$submissions):?><div class="rv-empty"><div style="font-size:3rem">📄</div><strong>No submissions yet</strong><p>Start a draft and submit your research when it is ready for review.</p><a class="rv-btn primary" href="student_submit_research.php">Create first submission</a></div><?php else:?><div class="rv-list">
<?php foreach($submissions as $s): ?><article class="rv-row"><div style="min-width:0;flex:1"><div style="display:flex;flex-wrap:wrap;gap:.6rem;align-items:center"><h3><?= htmlspecialchars((string)$s['title']) ?></h3><span class="rv-status <?= htmlspecialchars((string)$s['status']) ?>"><?= htmlspecialchars(rv_submission_status_label((string)$s['status'])) ?></span></div><div class="rv-meta"><span>🎓 <?= htmlspecialchars((string)($s['strand'] ?: 'No strand')) ?></span><span>📅 <?= htmlspecialchars((string)($s['year'] ?: '—')) ?></span><span>Updated <?= htmlspecialchars(date('M j, Y g:i A', strtotime((string)$s['updated_at']))) ?></span></div>
<?php if($s['status']==='revision_required' && !empty($s['review_notes'])):?><div class="rv-note"><strong>Reviewer note:</strong><br><?= nl2br(htmlspecialchars((string)$s['review_notes'])) ?></div><?php elseif($s['status']==='rejected' && !empty($s['review_notes'])):?><div class="rv-note" style="border-left-color:#ef4444"><strong>Reason:</strong><br><?= nl2br(htmlspecialchars((string)$s['review_notes'])) ?></div><?php endif;?>
</div><div class="rv-actions">
<?php if(!empty($s['pdf_path'])):?><a class="rv-btn secondary" target="_blank" rel="noopener" href="view_submission_pdf.php?id=<?= (int)$s['id'] ?>">👁️ Preview</a><?php endif;?>
<?php if(rv_submission_can_edit((string)$s['status'])):?><a class="rv-btn primary" href="student_submit_research.php?id=<?= (int)$s['id'] ?>">✏️ <?= $s['status']==='revision_required'?'Revise':'Edit' ?></a><?php endif;?>
<?php if($s['status']==='approved' && !empty($s['published_research_id'])):?><a class="rv-btn success" href="view_research.php?id=<?= (int)$s['published_research_id'] ?>">📚 Published</a><?php endif;?>
<?php if($s['status']==='draft'):?><form method="post" data-rv-confirm="Delete this draft permanently? This cannot be undone." data-rv-confirm-title="Delete draft?" data-rv-confirm-ok="Delete draft" data-rv-confirm-tone="danger"><input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(),ENT_QUOTES) ?>"><input type="hidden" name="submission_id" value="<?= (int)$s['id'] ?>"><button class="rv-btn danger" name="delete_draft" value="1">🗑️</button></form><?php endif;?>
</div></article><?php endforeach; ?></div><?php endif; ?>
</div></div></main></div><button id="rv-theme-toggle" class="rv-theme-toggle" type="button">🌙</button></body></html>
