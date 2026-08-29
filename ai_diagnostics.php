<?php
require_once 'includes/auth-check.php';
require_once 'includes/ai.php';
if ($role !== 'admin') { header('Location: dashboard.php'); exit; }

$pageTitle = 'AI Diagnostics';
$csrfToken = rv_csrf_token();
$cfg = rv_ai_config();
$testResult = null;
$pipelineResult = null;
$schemaReady = false;
$indexedCount = 0;
$chunkCount = 0;
$fullTextCount = 0;
$v2Count = 0;
$legacyCount = 0;
$schemaError = '';

try {
    $schemaReady = rv_ai_ensure_schema($conn);
    if ($schemaReady) {
        $r = $conn->query("SELECT COUNT(*) AS total FROM research_ai_index WHERE status='indexed'");
        if ($r) $indexedCount = (int)($r->fetch_assoc()['total'] ?? 0);
        $r = $conn->query("SELECT COUNT(*) AS total FROM research_ai_chunks");
        if ($r) $chunkCount = (int)($r->fetch_assoc()['total'] ?? 0);
        $engineEsc = $conn->real_escape_string(rv_ai_engine_name());
        $r = $conn->query("SELECT
            COALESCE(SUM(status='indexed' AND source_mode='full_text'),0) AS full_text,
            COALESCE(SUM(status='indexed' AND embedding_model='{$engineEsc}'),0) AS v2,
            COALESCE(SUM(status='indexed' AND (embedding_model IS NULL OR embedding_model<>'{$engineEsc}')),0) AS legacy
            FROM research_ai_index");
        if ($r) {
            $row = $r->fetch_assoc();
            $fullTextCount = (int)($row['full_text'] ?? 0);
            $v2Count = (int)($row['v2'] ?? 0);
            $legacyCount = (int)($row['legacy'] ?? 0);
        }
    }
} catch (Throwable $e) {
    $schemaError = $e->getMessage();
    error_log('ResearchVault AI diagnostics DB error: ' . $schemaError);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        if ($action === 'test_pipeline') {
            $pipelineResult = ['ok' => false, 'message' => 'Your request token expired. Refresh and try again.', 'steps' => []];
        } else {
            $testResult = ['ok' => false, 'message' => 'Your request token expired. Refresh and try again.'];
        }
    } elseif ($action === 'test_hf') {
        if (!rv_ai_is_configured()) {
            $testResult = ['ok' => false, 'message' => 'Hugging Face token is not configured in includes/private_config.php.'];
        } else {
            try {
                $started = microtime(true);
                $res = rv_ai_hf_response(
                    $cfg['search_model'],
                    'Reply with exactly the word OK and nothing else.',
                    'Connection test.',
                    80,
                    20
                );
                $elapsed = round(microtime(true) - $started, 2);
                if ($res['ok']) {
                    $testResult = ['ok' => true, 'message' => 'Hugging Face connection succeeded in ' . $elapsed . ' second(s). Response: ' . trim($res['text'])];
                } else {
                    $testResult = ['ok' => false, 'message' => 'Hugging Face connection failed: ' . ($res['error'] ?? 'Unknown error.')];
                }
            } catch (Throwable $e) {
                error_log('ResearchVault Hugging Face diagnostic error: ' . $e->getMessage());
                $testResult = ['ok' => false, 'message' => 'Hugging Face test caused a server-side error. Check the server PHP error log.'];
            }
        }
    } elseif ($action === 'test_pipeline') {
        $pipelineResult = rv_ai_diagnose_ask_pipeline($conn);
    }
}

$transport = function_exists('curl_init') ? 'PHP cURL' : ((bool)ini_get('allow_url_fopen') ? 'allow_url_fopen' : 'Unavailable');
$maxExecution = ini_get('max_execution_time');
$maxExecutionLabel = ($maxExecution === false || $maxExecution === '' || (int)$maxExecution === 0) ? 'No PHP limit reported' : ((int)$maxExecution . ' seconds');
$currentPageFile = 'ai_diagnostics.php';
?>
<!doctype html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ResearchVault — AI Diagnostics</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<style>
:root{--bg:#f8fafc;--card:#fff;--text:#111827;--muted:#64748b}[data-theme=dark]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#cbd5e1}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui;background:var(--bg);color:var(--text)}.app-container{display:flex;min-height:100vh}.left-panel{width:18rem;position:fixed;inset:0 auto 0 0;background:#7c3aed;padding:1.5rem 1rem;color:white;z-index:20;overflow:auto}.right-panel{margin-left:18rem;width:calc(100% - 18rem);padding:2rem}.load-btn{display:block;padding:.72rem .9rem;border-radius:.75rem;color:white!important;text-decoration:none}.load-btn:hover,.load-btn.active{background:rgba(255,255,255,.18)}.sidebar-close,.sidebar-overlay{display:none}.card{background:var(--card);border:1px solid rgba(148,163,184,.25);border-radius:1rem}.muted{color:var(--muted)}@media(max-width:900px){.left-panel{transform:translateX(-100%)}.right-panel{margin-left:0;width:100%;padding:1rem}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body><div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel"><div class="max-w-5xl mx-auto">
    <div class="mb-6"><div class="inline-flex px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-bold">🩺 Admin Tool</div><h1 class="text-3xl font-bold mt-2">AI Diagnostics</h1><p class="muted mt-1">Checks the server pieces required by AI Smart Search and Ask Research Vault without exposing your API key.</p></div>

    <?php if ($testResult): ?>
        <div class="mb-5 p-4 rounded-xl border <?= $testResult['ok'] ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-700' ?>"><?= htmlspecialchars($testResult['message']) ?></div>
    <?php endif; ?>

    <?php if ($pipelineResult): ?>
        <div class="mb-5 p-4 rounded-xl border <?= $pipelineResult['ok'] ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-700' ?>">
            <div class="font-bold"><?= htmlspecialchars($pipelineResult['message']) ?></div>
            <?php if (!empty($pipelineResult['steps'])): ?>
                <ul class="mt-3 text-sm list-disc pl-5 space-y-1"><?php foreach ($pipelineResult['steps'] as $step): ?><li><?= htmlspecialchars($step) ?></li><?php endforeach; ?></ul>
            <?php endif; ?>
            <?php if (!empty($pipelineResult['sample'])): ?><div class="mt-3 text-sm"><strong>Sample grounded response:</strong> <?= htmlspecialchars($pipelineResult['sample']) ?></div><?php endif; ?>
        </div>
    <?php endif; ?>

    <div class="grid md:grid-cols-2 gap-4">
        <?php
        $checks = [
            ['PHP version', PHP_VERSION, version_compare(PHP_VERSION, '7.4.0', '>=')],
            ['HTTP transport', $transport, $transport !== 'Unavailable'],
            ['Hugging Face token', rv_ai_is_configured() ? 'Configured' : 'Missing', rv_ai_is_configured()],
            ['AI database tables', $schemaReady ? 'Ready' : 'Unavailable', $schemaReady],
            ['Indexed research', (string)$indexedCount, $indexedCount > 0],
            ['AI Index v2 papers', (string)$v2Count, $v2Count > 0],
            ['Needs re-index upgrade', (string)$legacyCount, $legacyCount === 0],
            ['Full-PDF indexed papers', (string)$fullTextCount, $fullTextCount > 0],
            ['Stored AI chunks', (string)$chunkCount, $chunkCount > 0],
            ['PDF text extractor', rv_ai_find_pdftotext() ? 'Available' : 'Unavailable', rv_ai_find_pdftotext() !== null],
            ['PHP execution limit', $maxExecutionLabel, true],
            ['Hugging Face base URL', $cfg['base_url'], true],
            ['Search model', $cfg['search_model'], true],
            ['Answer model', $cfg['chat_model'], true],
        ];
        foreach ($checks as $c): ?>
            <div class="card p-4 flex items-start justify-between gap-4"><div><div class="font-semibold"><?= htmlspecialchars($c[0]) ?></div><div class="muted text-sm mt-1 break-all"><?= htmlspecialchars($c[1]) ?></div></div><div class="text-xl"><?= $c[2] ? '✅' : '⚠️' ?></div></div>
        <?php endforeach; ?>
    </div>

    <?php if ($schemaError): ?><div class="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">Database diagnostic error. Check your server PHP error log.</div><?php endif; ?>

    <?php if ($legacyCount > 0): ?>
    <div class="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
        <strong><?= $legacyCount ?> indexed paper<?= $legacyCount === 1 ? '' : 's' ?> still use the older chunk format.</strong> Open <a class="font-semibold underline" href="admin_ai_index.php">AI Research Index</a> and use <em>Index / Upgrade Next</em> so methodology/results/page-aware retrieval can use the new format.
    </div>
    <?php endif; ?>

    <div class="card p-5 mt-5">
        <h2 class="text-xl font-bold">Test Hugging Face connection</h2>
        <p class="muted text-sm mt-1">This sends one tiny request using the configured search model. It does not reveal your key.</p>
        <form method="post" class="mt-4"><input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken) ?>"><input type="hidden" name="action" value="test_hf"><button class="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold">Run Hugging Face Connection Test</button></form>
    </div>


    <div class="card p-5 mt-5">
        <h2 class="text-xl font-bold">Test the full Ask pipeline</h2>
        <p class="muted text-sm mt-1">Checks indexed research, local candidate retrieval, then sends one source-grounded request using the answer model. This is much closer to a real Ask Research Vault request than the tiny OK test.</p>
        <form method="post" class="mt-4"><input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken) ?>"><input type="hidden" name="action" value="test_pipeline"><button class="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold">Run Full Ask Pipeline Test</button></form>
    </div>

    <div class="card p-5 mt-5 text-sm">
        <h2 class="font-bold text-lg mb-2">If Ask Research Vault still fails</h2>
        <p class="muted">Check this page first. A missing API key, unavailable cURL/HTTP access, no indexed research, or a very short PHP execution limit will show here instead of producing a blank error page.</p>
    </div>
</div></main></div>
<script>document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light');</script>
</body></html>
