<?php
require_once 'includes/auth-check.php';
require_once 'includes/content_protection.php';

if (($role ?? '') !== 'admin') {
    http_response_code(403);
    exit('Administrator access required.');
}

$currentPageFile = 'admin_research_access.php';
if (!rv_ensure_research_access_table($conn)) {
    http_response_code(503);
    exit('Research access logging is not initialized. Run database/migrations/004_research_access_logs.sql during deployment.');
}

$search = trim((string)($_GET['search'] ?? ''));
$dateFrom = trim((string)($_GET['from'] ?? ''));
$dateTo = trim((string)($_GET['to'] ?? ''));
$whereParts = []; $params = []; $types = '';
if ($search !== '') {
    $whereParts[] = "(l.access_code LIKE ? OR r.title LIKE ? OR u.email LIKE ? OR CONCAT(COALESCE(u.first_name,''), ' ', COALESCE(u.last_name,'')) LIKE ?)";
    $needle = '%' . $search . '%';
    array_push($params, $needle,$needle,$needle,$needle); $types .= 'ssss';
}
if ($dateFrom !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateFrom)) { $whereParts[]='l.viewed_at >= ?'; $params[]=$dateFrom.' 00:00:00'; $types.='s'; }
if ($dateTo !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateTo)) { $whereParts[]='l.viewed_at <= ?'; $params[]=$dateTo.' 23:59:59'; $types.='s'; }
$where = $whereParts ? 'WHERE '.implode(' AND ',$whereParts) : '';
$sql = "SELECT l.id,l.access_code,l.user_id,l.research_id,l.viewed_at,l.last_seen_at,l.expires_at,l.request_count,
               r.title,r.doi,u.email,u.first_name,u.last_name
        FROM research_access_logs l LEFT JOIN researches r ON r.id=l.research_id LEFT JOIN users u ON u.id=l.user_id
        {$where} ORDER BY l.viewed_at DESC LIMIT 250";
$stmt=$conn->prepare($sql);
if($params){$stmt->bind_param($types,...$params);} $stmt->execute(); $logs=$stmt->get_result(); $stmt->close();

$stats=['total'=>0,'today'=>0,'week'=>0,'users'=>0,'researches'=>0];
$statsResult=$conn->query("SELECT COUNT(*) total,
 SUM(DATE(viewed_at)=CURDATE()) today,
 SUM(viewed_at >= DATE_SUB(NOW(),INTERVAL 7 DAY)) week,
 COUNT(DISTINCT user_id) users, COUNT(DISTINCT research_id) researches FROM research_access_logs");
if($statsResult)$stats=array_merge($stats,$statsResult->fetch_assoc()?:[]);
$topViewed=[];
$top=$conn->query("SELECT l.research_id,COALESCE(r.title,CONCAT('Research #',l.research_id)) title,r.doi,COUNT(*) sessions,COUNT(DISTINCT l.user_id) viewers
 FROM research_access_logs l LEFT JOIN researches r ON r.id=l.research_id GROUP BY l.research_id,r.title,r.doi ORDER BY sessions DESC LIMIT 5");
if($top)while($row=$top->fetch_assoc())$topViewed[]=$row;
?>
<!doctype html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Research Access Logs - ResearchVault</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap">
<style>
:root{--primary:#7c3aed;--accent:#fbbf24;--bg:#f8fafc;--card:#fff;--text:#0f172a;--muted:#64748b;--border:#e2e8f0}
[data-theme="dark"]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#94a3b8;--border:#334155}
*{box-sizing:border-box}body{margin:0;font-family:Inter,sans-serif;background:var(--bg);color:var(--text);min-height:100vh}.app-container{display:flex;min-height:100vh}.right-panel{flex:1;margin-left:18rem;padding:2rem;min-width:0}.title{font-size:2rem;font-weight:800;background:linear-gradient(135deg,#7c3aed,#fbbf24);-webkit-background-clip:text;color:transparent}.muted{color:var(--muted)}.card{background:var(--card);border:1px solid var(--border);border-radius:1rem;box-shadow:0 10px 30px rgba(15,23,42,.06)}.stat{padding:1.1rem}.stat strong{display:block;font-size:1.7rem;color:var(--primary)}.filter{padding:1rem;display:flex;gap:.75rem;flex-wrap:wrap}.input{flex:1;min-width:220px;padding:.75rem 1rem;border:1px solid var(--border);border-radius:.75rem;background:var(--card);color:var(--text)}.btn{padding:.75rem 1rem;border-radius:.75rem;border:0;background:linear-gradient(135deg,#7c3aed,#f59e0b);color:#fff;font-weight:700;cursor:pointer}.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse;font-size:.88rem}.table th,.table td{padding:.9rem 1rem;text-align:left;border-bottom:1px solid var(--border);vertical-align:top}.table th{color:var(--muted);font-size:.75rem;text-transform:uppercase;letter-spacing:.05em}.code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#7c3aed;font-weight:800}.badge{display:inline-block;padding:.25rem .55rem;border-radius:999px;background:rgba(124,58,237,.1);color:#7c3aed;font-size:.72rem;font-weight:700}.theme{position:fixed;right:1.25rem;bottom:1.25rem;width:3rem;height:3rem;border:0;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#f59e0b);color:white;cursor:pointer;box-shadow:0 8px 24px rgba(124,58,237,.25)}@media(max-width:900px){.right-panel{margin-left:0;padding:5rem 1rem 1.5rem}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
<script>document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light');</script>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel">
    <div class="mb-7">
        <div class="title">🔏 Research Access Logs</div>
        <p class="muted mt-2">Trace protected viewing sessions using the public-safe Access ID shown in each viewer watermark.</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div class="card stat"><span class="muted text-sm">Total Sessions</span><strong><?= (int)$stats['total'] ?></strong></div>
        <div class="card stat"><span class="muted text-sm">Today</span><strong><?= (int)$stats['today'] ?></strong></div>
        <div class="card stat"><span class="muted text-sm">Last 7 Days</span><strong><?= (int)$stats['week'] ?></strong></div>
        <div class="card stat"><span class="muted text-sm">Unique Viewers</span><strong><?= (int)$stats['users'] ?></strong></div>
        <div class="card stat"><span class="muted text-sm">Researches Viewed</span><strong><?= (int)$stats['researches'] ?></strong></div>
    </div>

    <form class="card filter mb-6" method="get">
        <input class="input" name="search" value="<?= htmlspecialchars($search, ENT_QUOTES, 'UTF-8') ?>" placeholder="Search Access ID, research title, viewer name or email...">
        <input class="input" style="flex:0 1 170px" type="date" name="from" value="<?= htmlspecialchars($dateFrom) ?>" title="From date">
        <input class="input" style="flex:0 1 170px" type="date" name="to" value="<?= htmlspecialchars($dateTo) ?>" title="To date">
        <button class="btn" type="submit">Filter Logs</button>
        <?php if ($search !== '' || $dateFrom !== '' || $dateTo !== ''): ?><a class="px-4 py-3 rounded-xl border" style="border-color:var(--border);color:var(--text);text-decoration:none" href="admin_research_access.php">Clear</a><?php endif; ?>
    </form>

    <?php if($topViewed): ?>
    <div class="card" style="padding:1.1rem;margin-bottom:1.5rem"><div class="font-bold mb-3">🔥 Most Viewed Researches</div><div class="grid md:grid-cols-5 gap-3"><?php foreach($topViewed as $i=>$item):?><div style="padding:.8rem;border:1px solid var(--border);border-radius:.8rem"><div class="muted text-xs">#<?= $i+1 ?> · <?= (int)$item['sessions'] ?> sessions</div><div class="font-semibold text-sm mt-1"><?= htmlspecialchars((string)$item['title']) ?></div><div class="muted text-xs mt-1"><?= (int)$item['viewers'] ?> unique viewer<?= (int)$item['viewers']===1?'':'s' ?></div><?php if(!empty($item['doi'])):?><a class="text-purple-600 text-xs font-semibold" href="research.php?doi=<?= urlencode((string)$item['doi']) ?>">Open research →</a><?php endif;?></div><?php endforeach;?></div></div>
    <?php endif; ?>

    <div class="card table-wrap">
        <table class="table">
            <thead><tr><th>Access ID</th><th>Viewer</th><th>Research</th><th>Opened</th><th>Last Used</th><th>State</th></tr></thead>
            <tbody>
            <?php if ($logs->num_rows === 0): ?>
                <tr><td colspan="6" class="muted text-center py-10">No protected viewing sessions found.</td></tr>
            <?php else: while ($log = $logs->fetch_assoc()):
                $viewer = trim((string)$log['first_name'] . ' ' . (string)$log['last_name']);
                if ($viewer === '') $viewer = 'User #' . (int)$log['user_id'];
                $expired = strtotime((string)$log['expires_at']) < time();
            ?>
                <tr>
                    <td><div class="code"><?= htmlspecialchars($log['access_code']) ?></div><div class="muted text-xs">User #<?= (int)$log['user_id'] ?></div></td>
                    <td><div class="font-semibold"><?= htmlspecialchars($viewer) ?></div><div class="muted text-xs"><?= htmlspecialchars((string)$log['email']) ?></div></td>
                    <td><div class="font-semibold"><?= htmlspecialchars((string)($log['title'] ?: 'Research #' . $log['research_id'])) ?></div><?php if (!empty($log['doi'])): ?><a class="text-purple-600 text-xs" href="research.php?doi=<?= urlencode($log['doi']) ?>">View research</a><?php endif; ?></td>
                    <td><?= htmlspecialchars(date('M j, Y g:i A', strtotime($log['viewed_at']))) ?></td>
                    <td><?= $log['last_seen_at'] ? htmlspecialchars(date('M j, g:i A', strtotime($log['last_seen_at']))) : '<span class="muted">Not streamed</span>' ?></td>
                    <td><span class="badge"><?= $expired ? 'Expired' : 'Active' ?></span><div class="muted text-xs mt-1">Requests: <?= (int)$log['request_count'] ?></div></td>
                </tr>
            <?php endwhile; endif; ?>
            </tbody>
        </table>
    </div>
</main>
</div>
<button class="theme" type="button" onclick="const e=document.documentElement;const n=e.getAttribute('data-theme')==='dark'?'light':'dark';e.setAttribute('data-theme',n);localStorage.setItem('theme',n)">◐</button>
</body>
</html>
