<?php
require_once 'includes/auth-check.php';
require_once 'includes/ai.php';
if ($role !== 'admin') { header('Location: dashboard.php'); exit; }

$pageTitle = 'AI Research Index';
$csrfToken = rv_csrf_token();
$message = '';
$error = '';
$debugDetails = [];

try {
    if (!rv_ai_ensure_schema($conn)) {
        $error = 'AI database tables are unavailable. Run ai_research.sql in phpMyAdmin.';
    }
} catch (Throwable $e) {
    $error = 'AI database setup failed.';
    $debugDetails[] = $e->getMessage();
    error_log('ResearchVault AI index schema error: ' . $e->getMessage());
}

$hasStatus = rv_ai_table_has_column($conn, 'researches', 'status');
$hasUploadedAt = rv_ai_table_has_column($conn, 'researches', 'uploaded_at');
$statusExpr = $hasStatus ? 'r.status' : "''";
$uploadedExpr = $hasUploadedAt ? 'r.uploaded_at' : 'NULL';
$orderExpr = $hasUploadedAt ? 'r.uploaded_at' : 'r.id';
$currentAiEngine = rv_ai_engine_name();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $error === '') {
    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Your request token expired. Refresh and try again.';
    } else {
        $action = $_POST['action'] ?? '';
        try {
            if ($action === 'index_one') {
                $rid = (int)($_POST['research_id'] ?? 0);
                if ($rid > 0) {
                    $result = rv_ai_index_research($conn, $rid);
                    if ($result['success']) $message = $result['message']; else $error = $result['message'];
                }
            } elseif ($action === 'index_next') {
                $approvalFilter = $hasStatus
                    ? "(r.status='approved' OR r.status IS NULL OR r.status='')"
                    : '1=1';
                $q = "SELECT r.id FROM researches r
                      LEFT JOIN research_ai_index ai ON ai.research_id=r.id
                      WHERE {$approvalFilter}
                        AND (ai.status IS NULL OR ai.status IN ('not_indexed','failed') OR ai.embedding_model IS NULL OR ai.embedding_model <> '{$currentAiEngine}')
                      ORDER BY CASE WHEN ai.status='indexed' THEN 1 ELSE 0 END ASC, {$orderExpr} ASC LIMIT 1";
                $res = $conn->query($q);
                $row = $res ? $res->fetch_assoc() : null;
                if (!$row) {
                    $message = 'All approved research papers are already using the current AI index format, or no research is available.';
                } else {
                    $result = rv_ai_index_research($conn, (int)$row['id']);
                    if ($result['success']) $message = $result['message'] . ' Click “Index / Upgrade Next” again to continue.'; else $error = $result['message'];
                }
            }
        } catch (Throwable $e) {
            $error = 'Indexing failed because of a database/server error.';
            $debugDetails[] = $e->getMessage();
            error_log('ResearchVault admin AI index POST error: ' . $e->getMessage());
        }
    }
}

$stats = ['total'=>0,'indexed'=>0,'failed'=>0,'full_text'=>0,'legacy'=>0];
try {
    $engineEsc = $conn->real_escape_string($currentAiEngine);
    $statsRes = $conn->query("SELECT COUNT(*) total,
        COALESCE(SUM(status='indexed'),0) indexed,
        COALESCE(SUM(status='failed'),0) failed,
        COALESCE(SUM(status='indexed' AND source_mode='full_text'),0) full_text,
        COALESCE(SUM(status='indexed' AND (embedding_model IS NULL OR embedding_model <> '{$engineEsc}')),0) legacy
        FROM research_ai_index");
    if ($statsRes) {
        $row = $statsRes->fetch_assoc();
        foreach ($stats as $k=>$_) $stats[$k]=(int)($row[$k]??0);
    }
} catch (Throwable $e) {
    if ($error === '') $error = 'Could not read AI index statistics.';
    $debugDetails[] = $e->getMessage();
    error_log('ResearchVault AI index stats error: ' . $e->getMessage());
}

$researches = [];
try {
    $listSql = "SELECT r.id,r.title,r.authors,r.year,r.strand,
                       {$statusExpr} AS status,
                       {$uploadedExpr} AS uploaded_at,
                       COALESCE(ai.status,'not_indexed') ai_status,
                       COALESCE(ai.source_mode,'abstract') source_mode,
                       COALESCE(ai.chunk_count,0) chunk_count,
                       ai.indexed_at, ai.last_error, ai.embedding_model
                FROM researches r
                LEFT JOIN research_ai_index ai ON ai.research_id=r.id
                ORDER BY {$orderExpr} DESC";
    $list = $conn->query($listSql);
    if ($list) {
        while ($row = $list->fetch_assoc()) $researches[] = $row;
    }
} catch (Throwable $e) {
    if ($error === '') $error = 'Could not load the research list.';
    $debugDetails[] = $e->getMessage();
    error_log('ResearchVault AI index list error: ' . $e->getMessage());
}

$pdfBin = rv_ai_find_pdftotext();
$pdfExtractor = $pdfBin !== null;
$isLocalhost = in_array($_SERVER['SERVER_NAME'] ?? '', ['localhost', '127.0.0.1', '::1'], true);
?>
<!doctype html><html lang="en" data-theme="light"><head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ResearchVault — AI Research Index</title><link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<style>:root{--bg:#f8fafc;--card:#fff;--text:#111827;--muted:#64748b}[data-theme=dark]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#cbd5e1}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui;background:var(--bg);color:var(--text)}.app-container{display:flex;min-height:100vh}.left-panel{width:18rem;position:fixed;inset:0 auto 0 0;background:#7c3aed;padding:1.5rem 1rem;color:white;z-index:20;overflow:auto}.right-panel{margin-left:18rem;width:calc(100% - 18rem);padding:2rem}.load-btn{display:block;padding:.72rem .9rem;border-radius:.75rem;color:white!important;text-decoration:none}.load-btn:hover,.load-btn.active{background:rgba(255,255,255,.18)}.sidebar-close,.sidebar-overlay{display:none}.card{background:var(--card);border:1px solid rgba(148,163,184,.25);border-radius:1rem}.muted{color:var(--muted)}@media(max-width:900px){.left-panel{transform:translateX(-100%)}.right-panel{margin-left:0;width:100%;padding:1rem}}</style><link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head><body><div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel"><div class="max-w-7xl mx-auto">
<div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6"><div><div class="inline-flex px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-bold">🧠 Admin AI Index</div><h1 class="text-3xl font-bold mt-2">Research AI Index</h1><p class="muted mt-1">Index research into local text chunks before it can appear in AI Smart Search or Ask Research Vault.</p></div>
<form method="post"><input type="hidden" name="csrf_token" value="<?=htmlspecialchars($csrfToken)?>"><input type="hidden" name="action" value="index_next"><button class="px-5 py-3 bg-purple-600 text-white rounded-xl font-semibold">Index / Upgrade Next</button></form></div>
<?php if($message):?><div class="p-4 mb-4 rounded-xl bg-green-50 border border-green-200 text-green-800"><?=htmlspecialchars($message)?></div><?php endif;?>
<?php if($error):?><div class="p-4 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700"><strong><?=htmlspecialchars($error)?></strong><?php if($isLocalhost && $debugDetails):?><div class="mt-2 text-xs font-mono break-all"><?=htmlspecialchars(implode(' | ', $debugDetails))?></div><?php endif;?></div><?php endif;?>
<?php if(!rv_ai_is_configured()):?><div class="p-4 mb-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800"><strong>Hugging Face token missing.</strong> You can still index papers locally, but AI Smart Search and Ask Research Vault need the key in <code>includes/private_config.php</code>.</div><?php endif;?>
<div class="grid md:grid-cols-4 gap-4 mb-6">
<?php foreach([['Indexed',$stats['indexed'],'✅'],['Needs AI upgrade',$stats['legacy'],'🆙'],['Full PDF text',$stats['full_text'],'📄'],['PDF extractor',$pdfExtractor?'Available':'Unavailable',$pdfExtractor?'🟢':'🟡']] as $s):?><div class="card p-4"><div class="text-2xl"><?=$s[2]?></div><div class="text-2xl font-bold mt-1"><?=htmlspecialchars((string)$s[1])?></div><div class="muted text-sm"><?=$s[0]?></div></div><?php endforeach;?>
</div>
<?php if(!$pdfExtractor):?><div class="card p-4 mb-6 text-sm text-amber-800 bg-amber-50"><strong>PDF text extractor unavailable.</strong> That is okay: Research Vault will index each paper's title, authors, metadata, and abstract. On Windows/XAMPP, install <code>pdftotext</code> only if you want full-PDF indexing.</div><?php endif;?>
<div class="card p-4 mb-6 text-sm muted"><strong class="text-slate-900">AI Index v3:</strong> indexing is still local and does not call Hugging Face or spend AI credits. When <code>pdftotext</code> is available, Research Vault now preserves PDF pages, creates smaller chunks, and labels likely sections such as Methodology, Results, Conclusion, and Limitations. Existing indexed papers marked as needing an upgrade should be re-indexed once.</div>
<div class="card overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-left border-b"><th class="p-4">Research</th><th class="p-4">Status</th><th class="p-4">AI Coverage</th><th class="p-4">AI Source</th><th class="p-4">Chunks</th><th class="p-4">Indexed</th><th class="p-4">Action</th></tr></thead><tbody>
<?php foreach($researches as $r): $coverage=rv_ai_research_coverage($conn,(int)$r['id']); ?><tr class="border-b border-slate-200/50"><td class="p-4 min-w-[280px]"><div class="font-semibold"><?=htmlspecialchars((string)$r['title'])?></div><div class="muted text-xs"><?=htmlspecialchars((string)$r['authors'])?> · <?=htmlspecialchars((string)$r['strand'])?> · <?=(int)$r['year']?></div><?php if($r['last_error']):?><div class="text-red-600 text-xs mt-1"><?=htmlspecialchars((string)$r['last_error'])?></div><?php endif;?></td><td class="p-4"><?=htmlspecialchars((string)$r['ai_status'])?><div class="muted text-xs">research: <?=htmlspecialchars((string)$r['status'])?></div></td><td class="p-4"><div class="font-semibold <?= ($coverage['level']??'none')==='full'?'text-green-600':(($coverage['level']??'none')==='partial'?'text-amber-600':'text-red-600') ?>"><?= htmlspecialchars((string)($coverage['emoji']??'')) ?> <?= htmlspecialchars((string)($coverage['label']??'Not Indexed')) ?></div><div class="muted text-xs mt-1"><?= htmlspecialchars((string)($coverage['message']??'')) ?></div><div class="muted text-xs mt-1">Methodology <?= !empty($coverage['sections']['methodology'])?'✓':'—' ?> · Results <?= !empty($coverage['sections']['results'])?'✓':'—' ?> · Conclusion <?= !empty($coverage['sections']['conclusion'])?'✓':'—' ?></div></td><td class="p-4"><?=htmlspecialchars(str_replace('_',' ',(string)$r['source_mode']))?><?php if(($r['ai_status']??'')==='indexed' && ($r['embedding_model']??'')!==$currentAiEngine):?><div class="mt-1 inline-flex px-2 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">Upgrade recommended</div><?php elseif(($r['embedding_model']??'')===$currentAiEngine):?><div class="mt-1 text-xs text-green-600">AI Index v3</div><?php endif;?></td><td class="p-4"><?=(int)$r['chunk_count']?></td><td class="p-4"><?=htmlspecialchars((string)($r['indexed_at']?:'—'))?></td><td class="p-4"><form method="post"><input type="hidden" name="csrf_token" value="<?=htmlspecialchars($csrfToken)?>"><input type="hidden" name="action" value="index_one"><input type="hidden" name="research_id" value="<?=(int)$r['id']?>"><button class="px-3 py-2 rounded-lg bg-slate-900 text-white"><?=$r['ai_status']==='indexed'?'Re-index':'Index'?></button></form></td></tr><?php endforeach;?>
</tbody></table></div>
</div></main></div><script>document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light');</script></body></html>
