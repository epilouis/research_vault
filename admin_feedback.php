<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/feedback.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit;
}

// Handle filters
$filters = [
    'rating' => $_GET['rating'] ?? '',
    'recommendation' => isset($_GET['recommendation']) ? $_GET['recommendation'] : '',
    'search' => $_GET['search'] ?? '',
    'sort' => $_GET['sort'] ?? 'recent'
];

$reviews = get_all_reviews($filters);
$stats = get_website_stats();
$sentiment = get_sentiment_summary();
$trends = function_exists('get_feedback_trends') ? get_feedback_trends() : ['current'=>[],'previous'=>[],'delta'=>[],'current_count'=>0,'previous_count'=>0];

// Export CSV
if (isset($_GET['export'])) {
    header('Content-Type: text/csv');
    header('Content-Disposition: attachment; filename="website_reviews.csv"');
    $output = fopen('php://output', 'w');
    fputcsv($output, ['User', 'Email', 'Overall', 'Navigation', 'Search', 'Performance', 'Design', 'Recommendation', 'Feedback', 'Created At']);
    while ($row = $reviews->fetch_assoc()) {
        fputcsv($output, [
            $row['first_name'] . ' ' . $row['last_name'],
            $row['email'],
            $row['overall_rating'],
            $row['navigation_rating'],
            $row['search_rating'],
            $row['performance_rating'],
            $row['design_rating'],
            $row['recommendation'] ? 'Yes' : 'No',
            $row['feedback'],
            $row['created_at']
        ]);
    }
    fclose($output);
    exit;
}

// For pagination if needed – we'll keep it simple
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Feedback Analytics</title>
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&amp;display=swap">
<style>
:root{
    --primary-purple:#7C3AED;--secondary-purple:#8B5CF6;--light-purple:#A78BFA;
    --accent-yellow:#FBBF24;--secondary-yellow:#F59E0B;
    --bg-color:#FAFAFA;--card-bg:#FFFFFF;--text-primary:#1F2937;--text-secondary:#6B7280;
    --border-color:#E5E7EB;--hover-color:#F3F4F6;--shadow-color:rgba(15,23,42,.08);
    --input-bg:#FFFFFF;--table-head:#F8FAFC;
}
[data-theme="dark"]{
    --bg-color:#0F172A;--card-bg:#1E293B;--text-primary:#F8FAFC;--text-secondary:#CBD5E1;
    --border-color:#374151;--hover-color:#334155;--shadow-color:rgba(0,0,0,.28);
    --input-bg:#172033;--table-head:#172033;
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:'Inter',sans-serif;background:var(--bg-color);color:var(--text-primary)}
body{overflow-x:hidden}.app-container{display:flex;min-height:100vh}.right-panel{flex:1;margin-left:18rem;padding:2rem;background:var(--bg-color);min-height:100vh;min-width:0}
.page-shell{max-width:1280px;margin:0 auto}.eyebrow{font-size:.8rem;font-weight:700;color:var(--text-secondary);margin-bottom:.35rem}.main-heading{font-size:2rem;font-weight:800;margin:0;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));-webkit-background-clip:text;background-clip:text;color:transparent}.muted{color:var(--text-secondary)}
.analytics-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin:1.45rem 0}.analytics-card{background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:1.15rem;box-shadow:0 2px 8px var(--shadow-color);display:flex;align-items:center;gap:.9rem}.analytics-icon{width:2.8rem;height:2.8rem;border-radius:.8rem;display:flex;align-items:center;justify-content:center;font-size:1.35rem;background:linear-gradient(135deg,rgba(124,58,237,.16),rgba(251,191,36,.18));flex:0 0 auto}.analytics-value{font-size:1.45rem;font-weight:800;line-height:1}.analytics-label{font-size:.78rem;color:var(--text-secondary);margin-top:.28rem}
.glass-card{background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;box-shadow:0 4px 12px var(--shadow-color)}.section-card{padding:1.25rem 1.35rem;margin-bottom:1.35rem}.section-title{font-size:1rem;font-weight:800;margin:0 0 .95rem;color:var(--text-primary)}
.category-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.85rem}.category-item{padding:.95rem;border:1px solid var(--border-color);border-radius:.8rem;background:var(--hover-color)}.category-label{font-size:.76rem;color:var(--text-secondary);font-weight:700}.category-value{font-size:1.1rem;font-weight:800;margin-top:.2rem;color:var(--primary-purple)}[data-theme="dark"] .category-value{color:#C4B5FD}
.chip-wrap{display:flex;flex-wrap:wrap;gap:.5rem}.chip{display:inline-flex;align-items:center;padding:.4rem .7rem;border-radius:999px;background:rgba(124,58,237,.12);color:#6D28D9;border:1px solid rgba(124,58,237,.18);font-size:.78rem;font-weight:700}[data-theme="dark"] .chip{color:#C4B5FD;background:rgba(124,58,237,.16)}
.filter-card{padding:1rem;margin-bottom:1.1rem}.filter-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}.filter-row form{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;width:100%}.control{height:2.65rem;padding:0 .75rem;border-radius:.68rem;border:1px solid var(--border-color);background:var(--input-bg);color:var(--text-primary);font-size:.84rem;outline:none;min-width:130px}.control:focus{border-color:var(--primary-purple);box-shadow:0 0 0 3px rgba(124,58,237,.12)}.search-control{flex:1;min-width:190px}
.table-card{overflow:hidden}.table-headline{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.15rem 1.25rem;border-bottom:1px solid var(--border-color)}.table-wrap{overflow-x:auto}.review-table{width:100%;border-collapse:collapse;min-width:1080px;font-size:.82rem}.review-table th{padding:.82rem .9rem;text-align:left;background:var(--table-head);color:var(--text-secondary);font-size:.72rem;text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid var(--border-color);white-space:nowrap}.review-table td{padding:.82rem .9rem;border-bottom:1px solid var(--border-color);vertical-align:middle;color:var(--text-primary)}.review-table tbody tr:hover{background:var(--hover-color)}.review-table tbody tr:last-child td{border-bottom:0}.rating-pill{display:inline-flex;align-items:center;gap:.25rem;padding:.32rem .55rem;border-radius:999px;background:rgba(251,191,36,.14);color:#B45309;font-weight:800}[data-theme="dark"] .rating-pill{color:#FCD34D}.feedback-text{max-width:300px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.delete-btn{width:2rem;height:2rem;border-radius:.6rem;border:1px solid rgba(239,68,68,.2);background:rgba(239,68,68,.08);color:#DC2626;cursor:pointer}.delete-btn:hover{background:#DC2626;color:#fff}[data-theme="dark"] .delete-btn{color:#FCA5A5}
.empty-state{text-align:center;padding:2.5rem 1rem;color:var(--text-secondary)}
#themeToggle{position:fixed;right:1.25rem;bottom:1.25rem;z-index:1200;width:2.8rem;height:2.8rem;border:0;border-radius:999px;color:#fff;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));box-shadow:0 5px 18px rgba(124,58,237,.3);cursor:pointer;font-size:1.05rem}
@media(max-width:1050px){.analytics-grid,.category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.right-panel{padding:1.25rem}}
@media(max-width:900px){.right-panel{margin-left:0;padding-top:4.5rem}}
@media(max-width:620px){.analytics-grid,.category-grid{grid-template-columns:1fr}.main-heading{font-size:1.65rem}.filter-row form>*{width:100%}.control{width:100%}.right-panel{padding-left:.85rem;padding-right:.85rem}.table-headline{align-items:flex-start;flex-direction:column}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
<button id="themeToggle" type="button" aria-label="Toggle theme">🌙</button>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel" id="main-content">
<div class="page-shell" id="rvFeedbackApp">
    <header class="mb-6">
        <p class="eyebrow">Admin analytics</p>
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
                <h1 class="main-heading">📊 Website Feedback Analytics</h1>
                <p class="muted mt-2 text-sm">Track ratings, recommendations, and feedback trends across ResearchVault.</p>
            </div>
            <a href="dashboard.php" class="toolbar-link">← Dashboard</a>
        </div>
    </header>

    <section class="analytics-grid" aria-label="Feedback statistics">
        <div class="analytics-card"><div class="analytics-icon">⭐</div><div><div class="analytics-value"><?= number_format($stats['avg_rating'], 1) ?></div><div class="analytics-label">Average rating</div></div></div>
        <div class="analytics-card"><div class="analytics-icon">💬</div><div><div class="analytics-value"><?= (int)$stats['total_reviews'] ?></div><div class="analytics-label">Total reviews</div></div></div>
        <div class="analytics-card"><div class="analytics-icon">👍</div><div><div class="analytics-value"><?= (int)$stats['recommend_percent'] ?>%</div><div class="analytics-label">Would recommend</div></div></div>
        <div class="analytics-card"><div class="analytics-icon">👥</div><div><div class="analytics-value"><?php $totalUsers=(int)$conn->query("SELECT COUNT(*) FROM users")->fetch_row()[0]; $notReviewed=max(0,$totalUsers-(int)$stats['total_reviews']); echo $notReviewed; ?></div><div class="analytics-label">Not reviewed yet</div></div></div>
    </section>

    <section class="glass-card section-card">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4"><div><h2 class="section-title" style="margin:0">📈 30-Day Feedback Trend</h2><p class="muted text-xs mt-1">Compares the latest 30 days with the 30 days before that.</p></div><div class="muted text-xs"><?= (int)$trends['current_count'] ?> recent review<?= (int)$trends['current_count']===1?'':'s' ?> · <?= (int)$trends['previous_count'] ?> previous</div></div>
        <div class="category-grid">
        <?php foreach(['overall_rating'=>'Overall','navigation_rating'=>'Navigation','search_rating'=>'Search','performance_rating'=>'Performance'] as $field=>$label): $cur=$trends['current'][$field]??null;$delta=$trends['delta'][$field]??null; ?>
            <div class="category-item"><div class="category-label"><?= htmlspecialchars($label) ?></div><div class="category-value"><?= $cur===null?'—':number_format($cur,1).' ★' ?></div><div class="text-xs mt-1 <?= $delta===null?'muted':($delta>0?'text-green-600':($delta<0?'text-red-600':'muted')) ?>"><?= $delta===null?'Not enough comparison data':(($delta>0?'↑ +':($delta<0?'↓ ': '→ ')).number_format($delta,1).' vs previous 30 days') ?></div></div>
        <?php endforeach; ?>
        </div>
    </section>

    <section class="glass-card section-card">
        <h2 class="section-title">Category Averages</h2>
        <div class="category-grid">
            <div class="category-item"><div class="category-label">Navigation</div><div class="category-value"><?= number_format($stats['navigation_avg'],1) ?> ★</div></div>
            <div class="category-item"><div class="category-label">Search</div><div class="category-value"><?= number_format($stats['search_avg'],1) ?> ★</div></div>
            <div class="category-item"><div class="category-label">Performance</div><div class="category-value"><?= number_format($stats['performance_avg'],1) ?> ★</div></div>
            <div class="category-item"><div class="category-label">Design</div><div class="category-value"><?= number_format($stats['design_avg'],1) ?> ★</div></div>
        </div>
    </section>

    <section class="glass-card section-card">
        <h2 class="section-title">Common Feedback Themes</h2>
        <div class="chip-wrap">
            <?php $hasTheme=false; foreach ($sentiment as $keyword=>$count): if ($count>0): $hasTheme=true; ?>
                <span class="chip"><?= htmlspecialchars(ucfirst($keyword)) ?> · <?= (int)$count ?></span>
            <?php endif; endforeach; ?>
            <?php if (!$hasTheme): ?><span class="muted text-sm">No recurring feedback themes yet.</span><?php endif; ?>
        </div>
    </section>

    <section class="glass-card filter-card">
        <div class="filter-row">
            <form method="GET" data-rv-feedback-filter>
                <select name="rating" class="control" aria-label="Rating filter">
                    <option value="">All ratings</option>
                    <?php for($i=5;$i>=1;$i--): ?><option value="<?= $i ?>" <?= ($filters['rating']==$i)?'selected':'' ?>><?= $i ?> ★</option><?php endfor; ?>
                </select>
                <select name="recommendation" class="control" aria-label="Recommendation filter">
                    <option value="">All recommendations</option>
                    <option value="1" <?= ($filters['recommendation']==='1')?'selected':'' ?>>Recommended</option>
                    <option value="0" <?= ($filters['recommendation']==='0')?'selected':'' ?>>Not recommended</option>
                </select>
                <select name="sort" class="control" aria-label="Sort reviews">
                    <option value="recent" <?= ($filters['sort']==='recent')?'selected':'' ?>>Most recent</option>
                    <option value="highest" <?= ($filters['sort']==='highest')?'selected':'' ?>>Highest rating</option>
                    <option value="lowest" <?= ($filters['sort']==='lowest')?'selected':'' ?>>Lowest rating</option>
                    <option value="helpful" <?= ($filters['sort']==='helpful')?'selected':'' ?>>Most helpful</option>
                </select>
                <input id="feedbackSearch" type="text" name="search" class="control search-control" placeholder="Search reviews..." value="<?= htmlspecialchars($filters['search']) ?>">
                <button type="submit" class="btn btn-primary">🔎 Filter</button>
                <a href="admin_feedback.php?export=1" class="btn btn-green">⬇ Export CSV</a>
            </form>
        </div>
    </section>

    <section class="glass-card table-card">
        <div class="table-headline"><div><h2 class="section-title" style="margin:0">All Reviews</h2><p class="muted text-xs mt-1">Detailed ratings and written feedback submitted by users.</p></div></div>
        <div class="table-wrap">
            <table class="review-table">
                <thead><tr><th>User</th><th>Email</th><th>Overall</th><th>Nav</th><th>Search</th><th>Perf</th><th>Design</th><th>Rec</th><th>Feedback</th><th>Date</th><th>Action</th></tr></thead>
                <tbody>
                <?php while($row=$reviews->fetch_assoc()): ?>
                    <tr>
                        <td><strong><?= htmlspecialchars($row['first_name'].' '.$row['last_name']) ?></strong></td>
                        <td class="muted"><?= htmlspecialchars($row['email']) ?></td>
                        <td><span class="rating-pill"><?= (int)$row['overall_rating'] ?> ★</span></td>
                        <td><?= (int)$row['navigation_rating'] ?></td><td><?= (int)$row['search_rating'] ?></td><td><?= (int)$row['performance_rating'] ?></td><td><?= (int)$row['design_rating'] ?></td>
                        <td><?= $row['recommendation']?'✅':'❌' ?></td>
                        <td><div class="feedback-text" title="<?= htmlspecialchars($row['feedback'] ?? '') ?>"><?= htmlspecialchars($row['feedback'] ?? '') ?></div></td>
                        <td class="muted"><?= date('M j, Y',strtotime($row['created_at'])) ?></td>
                        <td><form method="POST" action="delete_review.php" data-rv-feedback-delete><input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(),ENT_QUOTES,'UTF-8') ?>"><input type="hidden" name="id" value="<?= (int)$row['id'] ?>"><button type="submit" class="delete-btn" aria-label="Delete review">🗑</button></form></td>
                    </tr>
                <?php endwhile; ?>
                <?php if($reviews->num_rows===0): ?><tr><td colspan="11"><div class="empty-state">✨ No reviews match these filters.</div></td></tr><?php endif; ?>
                </tbody>
            </table>
        </div>
    </section>
</div>
</main>
</div>
<script>
(function(){
    const btn=document.getElementById('themeToggle');
    function sync(){const theme=document.documentElement.getAttribute('data-theme')||'light';btn.textContent=theme==='dark'?'☀️':'🌙';}
    sync();
    btn.addEventListener('click',function(){const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);sync();});
})();
</script>
<script id="rv-feedback-async-v1">
(function(){
 let timer=null,controller=null;
 async function load(url,options,push){
   if(controller)controller.abort();controller=new AbortController();
   const result=await RVUX.fetchDocument(url,Object.assign({},options||{},{signal:controller.signal}));
   const next=result.doc.querySelector('#rvFeedbackApp'),cur=document.getElementById('rvFeedbackApp');if(!next||!cur)throw new Error('Could not refresh feedback analytics.');
   RVUX.swap('#rvFeedbackApp',result.doc);if(push)history.replaceState({},'',url);
 }
 document.addEventListener('submit',async function(e){
   const filter=e.target.closest('form[data-rv-feedback-filter]');
   if(filter){e.preventDefault();const u=new URL('admin_feedback.php',location.href);new FormData(filter).forEach((v,k)=>{v=String(v).trim();if(v)u.searchParams.set(k,v)});try{await load(u.toString(),{},true)}catch(err){if(err.name!=='AbortError')RVUX.toast('Could not refresh feedback filters.','error')}return;}
   const del=e.target.closest('form[data-rv-feedback-delete]');if(!del)return;e.preventDefault();if(!await RVUX.confirm({title:'Delete review?',message:'This review will be permanently removed.',confirmText:'Delete review',tone:'danger'}))return;const btn=e.submitter||del.querySelector('button[type="submit"]');RVUX.setBusy(del,true,btn);try{await load(del.action,{method:'POST',body:RVUX.formData(del,btn)},false);RVUX.toast('Review deleted.','success')}catch(err){RVUX.toast('Could not delete the review.','error')}finally{RVUX.setBusy(del,false,btn)}
 });
 document.addEventListener('change',function(e){const form=e.target.closest('form[data-rv-feedback-filter]');if(form&&e.target.matches('select'))form.requestSubmit();});
 document.addEventListener('input',function(e){const form=e.target.closest('form[data-rv-feedback-filter]');if(!form||!e.target.matches('input[name="search"]'))return;clearTimeout(timer);timer=setTimeout(()=>form.requestSubmit(),420);});
})();
</script>
</body>
</html>
