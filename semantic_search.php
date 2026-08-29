<?php
require_once 'includes/auth-check.php';
require_once 'includes/ai.php';

$pageTitle = 'AI Smart Search';
$query = trim($_GET['q'] ?? '');
$results = [];
$error = '';
$notice = '';
$correctionNotice = '';

if ($query !== '') {
    if (rv_ai_strlen($query) > 500) {
        $error = 'Search question is too long. Keep it under 500 characters.';
    } else {
        $limit = rv_rate_limit_consume($conn, 'semantic_search', 'user:' . $user_id, 40, 3600);
        if (!$limit['allowed']) {
            $error = 'Too many AI searches. Please try again in about ' . max(1, (int)ceil($limit['retry_after'] / 60)) . ' minute(s).';
        } else {
            $search = rv_ai_semantic_search($conn, $query, 10, 1);
            if ($search['success']) {
                $results = $search['results'];
                if (!empty($search['query_was_corrected'])) {
                    $correctionNotice = 'Research Vault interpreted “' . $query . '” as “' . ($search['corrected_query'] ?? $query) . '”.';
                }
                if (!$results) $notice = 'No indexed research matched that idea yet.';
            } else {
                $error = $search['message'];
            }
        }
    }
}

$indexStats = ['indexed' => 0, 'total' => 0];
if (rv_ai_ensure_schema($conn)) {
    $r = $conn->query("SELECT COUNT(*) total, SUM(status='indexed') indexed FROM research_ai_index");
    if ($r) {
        $row = $r->fetch_assoc();
        $indexStats = ['indexed' => (int)($row['indexed'] ?? 0), 'total' => (int)($row['total'] ?? 0)];
    }
}
$currentPageFile = 'semantic_search.php';
?>
<!doctype html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ResearchVault — AI Smart Search</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<style>
:root{--primary:#7C3AED;--accent:#FBBF24;--bg:#f8fafc;--card:#fff;--text:#111827;--muted:#64748b}
[data-theme="dark"]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#cbd5e1}
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--text)}
.app-container{display:flex;min-height:100vh}.left-panel{width:18rem;position:fixed;inset:0 auto 0 0;background:#7c3aed;padding:1.5rem 1rem;color:white;z-index:20;overflow:auto}.right-panel{margin-left:18rem;width:calc(100% - 18rem);padding:2rem}.load-btn{display:block;padding:.72rem .9rem;border-radius:.75rem;color:white!important;text-decoration:none}.load-btn:hover,.load-btn.active{background:rgba(255,255,255,.18)}.sidebar-close,.sidebar-overlay{display:none}.card{background:var(--card);border:1px solid rgba(148,163,184,.25);border-radius:1rem;box-shadow:0 10px 30px rgba(15,23,42,.06)}.muted{color:var(--muted)}
/* AI Smart Search dark-mode contrast fix */
[data-theme="dark"] .right-panel{color:var(--text)}
[data-theme="dark"] .card{color:var(--text);border-color:rgba(148,163,184,.28)}
[data-theme="dark"] #q{background:#0f172a!important;color:#f8fafc!important;border-color:#475569!important}
[data-theme="dark"] #q::placeholder{color:#94a3b8!important;opacity:1}
[data-theme="dark"] .text-slate-900{color:#f8fafc!important}
[data-theme="dark"] .text-slate-700{color:#e2e8f0!important}
[data-theme="dark"] .text-slate-500{color:#94a3b8!important}
[data-theme="dark"] .bg-purple-100{background:rgba(124,58,237,.18)!important}
[data-theme="dark"] .bg-purple-50{background:rgba(124,58,237,.14)!important}
[data-theme="dark"] .border-purple-200{border-color:rgba(167,139,250,.38)!important}
[data-theme="dark"] .text-purple-700{color:#c4b5fd!important}
[data-theme="dark"] .text-purple-800{color:#ddd6fe!important}
[data-theme="dark"] .text-purple-600{color:#c4b5fd!important}
[data-theme="dark"] .bg-red-50{background:rgba(127,29,29,.28)!important}
[data-theme="dark"] .border-red-200{border-color:rgba(248,113,113,.4)!important}
[data-theme="dark"] .text-red-700{color:#fca5a5!important}
[data-theme="dark"] .bg-amber-50{background:rgba(120,53,15,.24)!important}
[data-theme="dark"] .border-amber-200{border-color:rgba(251,191,36,.36)!important}
[data-theme="dark"] .text-amber-800{color:#fde68a!important}
@media(max-width:900px){.left-panel{transform:translateX(-100%)}.right-panel{margin-left:0;width:100%;padding:1rem}.sidebar-close{display:block}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel">
    <div class="max-w-6xl mx-auto">
        <div class="mb-8">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">🧠 Semantic Search</div>
            <h1 class="text-3xl md:text-4xl font-bold mt-3">Search by meaning, not just exact words.</h1>
            <p class="muted mt-2 max-w-3xl">Ask naturally, like “research about students losing focus because of phones.” Research Vault compares the meaning of your question with indexed research content.</p>
        </div>

        <form method="get" class="card p-5 mb-6">
            <label for="q" class="font-semibold block mb-2">What are you looking for?</label>
            <div class="flex flex-col md:flex-row gap-3">
                <input id="q" name="q" maxlength="500" value="<?= htmlspecialchars($query) ?>" placeholder="e.g. How does social media affect students' study habits?" class="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-slate-900 focus:ring-2 focus:ring-purple-500 outline-none" required>
                <button class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold">✨ Smart Search</button>
            </div>
            <div class="mt-3 text-xs muted">AI index: <?= $indexStats['indexed'] ?> research paper(s) ready.</div>
        </form>

        <?php if ($error): ?><div class="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700"><?= htmlspecialchars($error) ?></div><?php endif; ?>
        <?php if ($correctionNotice): ?><div class="mb-5 p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-800">✨ <?= htmlspecialchars($correctionNotice) ?></div><?php endif; ?>
        <?php if ($notice): ?><div class="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800"><?= htmlspecialchars($notice) ?></div><?php endif; ?>

        <?php if ($query !== '' && !$error && $results): ?>
        <div class="flex items-center justify-between mb-4"><h2 class="text-xl font-bold">Best AI-ranked matches</h2><span class="muted text-sm"><?= count($results) ?> result(s)</span></div>
        <div class="space-y-4">
            <?php foreach ($results as $i => $item):
                $pct = max(0, min(100, (int)round(((float)$item['score']) * 100)));
                $snippet = trim((string)($item['chunks'][0]['content'] ?? $item['abstract']));
                if (rv_ai_strlen($snippet) > 420) $snippet = rv_ai_substr($snippet, 0, 420) . '…';
            ?>
            <article class="card p-5">
                <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div class="min-w-0">
                        <div class="text-xs font-bold text-purple-600 mb-1">#<?= $i + 1 ?> · <?= $pct ?>% AI relevance</div>
                        <h3 class="text-xl font-bold"><?= htmlspecialchars($item['title']) ?></h3>
                        <div class="muted text-sm mt-1"><?= htmlspecialchars($item['authors']) ?> · <?= htmlspecialchars($item['strand']) ?> · <?= (int)$item['year'] ?></div>
                        <p class="muted mt-3 leading-relaxed whitespace-pre-line"><?= htmlspecialchars($snippet) ?></p>
                    </div>
                    <a href="research.php?doi=<?= urlencode($item['doi']) ?>" class="shrink-0 px-4 py-2 rounded-lg bg-purple-600 text-white font-semibold no-underline">View Research</a>
                </div>
            </article>
            <?php endforeach; ?>
        </div>
        <?php elseif ($query === ''): ?>
        <div class="grid md:grid-cols-3 gap-4">
            <?php foreach ([
                ['📱','Natural questions','Search the way you normally speak instead of guessing exact keywords.'],
                ['🔗','AI-ranked matches','Hugging Face expands the idea behind your question and reranks matching repository excerpts by relevance.'],
                ['📚','Repository only','Results come from research that has been indexed inside Research Vault.'],
            ] as $f): ?>
            <div class="card p-5"><div class="text-3xl mb-3"><?= $f[0] ?></div><h3 class="font-bold mb-2"><?= $f[1] ?></h3><p class="muted text-sm"><?= $f[2] ?></p></div>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
    </div>
</main>
</div>
<script>
const savedTheme=localStorage.getItem('theme')||'light';document.documentElement.setAttribute('data-theme',savedTheme);
</script>
</body>
</html>
