<?php
require_once 'includes/auth-check.php';
require_once 'includes/ai.php';

$pageTitle = 'Ask Research Vault';
$question = '';
$answer = '';
$sources = [];
$error = '';
$correctionNotice = '';
$evidenceStrength = null;
$detectedIntent = null;
$followups = [];
$evidenceResearchCount = 0;
$answerStyle = 'simple';
$usedConversationContext = false;
$contextResearchIds = [];
if (!empty($_SESSION['rv_ai_context_ids']) && !empty($_SESSION['rv_ai_context_at']) && (time() - (int)$_SESSION['rv_ai_context_at']) <= 1800) {
    $contextResearchIds = array_values(array_unique(array_filter(array_map('intval', (array)$_SESSION['rv_ai_context_ids']))));
}
$csrfToken = rv_csrf_token();

function rv_render_ai_answer(string $text): string
{
    // Escape model output first, then allow only tiny presentation-only Markdown.
    $safe = htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safe = preg_replace('/\*\*(.+?)\*\*/s', '<strong>$1</strong>', $safe);
    $safe = preg_replace('/(?<!\*)\*([^\n*]+)\*(?!\*)/', '<em>$1</em>', $safe);
    return nl2br($safe, false);
}

$rvHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$rvHost = preg_replace('/:\d+$/', '', $rvHost);
$rvIsDev = in_array($rvHost, ['localhost', '127.0.0.1', '::1'], true)
    || preg_match('/^10\./', $rvHost)
    || preg_match('/^192\.168\./', $rvHost)
    || preg_match('/^172\.(1[6-9]|2[0-9]|3[0-1])\./', $rvHost);
$rvAiHourlyLimit = $rvIsDev ? 100 : 15;
$rvAiDailyLimit = $rvIsDev ? null : 50;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Your session token expired. Refresh the page and try again.';
    } else {
        $question = trim($_POST['question'] ?? '');
        $answerStyle = in_array(($_POST['answer_style'] ?? 'simple'), ['simple','detailed','academic'], true) ? $_POST['answer_style'] : 'simple';
        if ($question === '' || rv_ai_strlen($question) < 5) {
            $error = 'Enter a question with at least 5 characters.';
        } elseif (rv_ai_strlen($question) > 700) {
            $error = 'Keep the question under 700 characters.';
        } else {
            $hourly = rv_rate_limit_consume($conn, 'ask_research_vault_hour_v2', 'user:' . $user_id, $rvAiHourlyLimit, 3600);
            if (!$hourly['allowed']) {
                $error = 'You reached the hourly AI question limit. Try again in about ' . max(1, (int)ceil($hourly['retry_after'] / 60)) . ' minute(s).';
            } else {
                $dailyAllowed = true;
                if ($rvAiDailyLimit !== null) {
                    $daily = rv_rate_limit_consume($conn, 'ask_research_vault_day_v2', 'user:' . $user_id, $rvAiDailyLimit, 86400);
                    if (!$daily['allowed']) {
                        $dailyAllowed = false;
                        $hours = max(1, (int)ceil($daily['retry_after'] / 3600));
                        $error = 'You reached the daily AI question limit. Try again in about ' . $hours . ' hour(s).';
                    }
                }
                if ($dailyAllowed) {
                $res = rv_ai_ask($conn, $question, $contextResearchIds, $answerStyle);
                if ($res['success']) {
                    $answer = (string)($res['answer'] ?? '');
                    $sources = $res['sources'] ?? [];
                    $evidenceStrength = $res['evidence_strength'] ?? null;
                    $detectedIntent = $res['intent'] ?? null;
                    $followups = $res['suggested_questions'] ?? [];
                    $evidenceResearchCount = (int)($res['evidence_research_count'] ?? 0);
                    $usedConversationContext = !empty($res['used_conversation_context']);
                    $nextContextIds = array_values(array_unique(array_filter(array_map('intval', (array)($res['context_research_ids'] ?? [])))));
                    if (!$nextContextIds && $sources) {
                        $nextContextIds = array_values(array_unique(array_filter(array_map(static function ($src) { return (int)($src['research_id'] ?? 0); }, $sources))));
                    }
                    if ($nextContextIds) {
                        $_SESSION['rv_ai_context_ids'] = $nextContextIds;
                        $_SESSION['rv_ai_context_at'] = time();
                    }
                    if (!empty($res['query_was_corrected'])) {
                        $correctionNotice = 'Research Vault interpreted “' . $question . '” as “' . ($res['corrected_query'] ?? $question) . '” for retrieval.';
                    }
                } else {
                    $error = (string)$res['message'];
                }
                }
            }
        }
    }
}
$currentPageFile = 'ask_research_vault.php';
?>
<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ResearchVault — Ask Research Vault</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
:root{--bg:#f8fafc;--card:#fff;--text:#111827;--muted:#64748b}[data-theme="dark"]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#cbd5e1}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--text)}.app-container{display:flex;min-height:100vh}.left-panel{width:18rem;position:fixed;inset:0 auto 0 0;background:#7c3aed;padding:1.5rem 1rem;color:white;z-index:20;overflow:auto}.right-panel{margin-left:18rem;width:calc(100% - 18rem);padding:2rem}.load-btn{display:block;padding:.72rem .9rem;border-radius:.75rem;color:white!important;text-decoration:none}.load-btn:hover,.load-btn.active{background:rgba(255,255,255,.18)}.sidebar-close,.sidebar-overlay{display:none}.card{background:var(--card);border:1px solid rgba(148,163,184,.25);border-radius:1rem;box-shadow:0 10px 30px rgba(15,23,42,.06)}.muted{color:var(--muted)}.answer{white-space:pre-wrap;line-height:1.75}@media(max-width:900px){.left-panel{transform:translateX(-100%)}.right-panel{margin-left:0;width:100%;padding:1rem}}
</style>
</head>
<body><div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel"><div class="max-w-5xl mx-auto">
    <div class="mb-7">
        <div class="inline-flex px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">🧠 Source-grounded AI</div>
        <h1 class="text-3xl md:text-4xl font-bold mt-3">Ask Research Vault</h1>
        <p class="muted mt-2">Ask questions about research stored in this repository. The assistant searches the indexed papers first and answers from the retrieved sources.</p>
    </div>

    <form method="post" class="card p-5">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken) ?>">
        <label for="question" class="font-semibold block mb-2">Your question</label>
        <textarea id="question" name="question" maxlength="700" rows="4" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 outline-none focus:ring-2 focus:ring-purple-500" placeholder="Example: What do the researches in this repository say about social media and students' academic performance?" required><?= htmlspecialchars($question) ?></textarea>
        <div class="mt-3 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
                <p class="text-xs muted"><?= $rvIsDev ? '🧪 Development limit: 100 AI questions per hour; daily cap disabled.' : '🛡️ Usage limit: 15 AI questions per hour and 50 questions per 24 hours per account.' ?></p>
                <p class="text-xs muted mt-1">The AI uses Research Vault sources only and cites evidence with tags such as [S1]. Short follow-up context expires after 30 minutes.</p>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 sm:items-end">
                <label class="text-xs font-semibold">Answer style
                    <select name="answer_style" class="mt-1 block px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900">
                        <option value="simple" <?= $answerStyle==='simple'?'selected':'' ?>>Simple</option>
                        <option value="detailed" <?= $answerStyle==='detailed'?'selected':'' ?>>Detailed</option>
                        <option value="academic" <?= $answerStyle==='academic'?'selected':'' ?>>Academic</option>
                    </select>
                </label>
                <button class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold">Ask Research Vault ✨</button>
            </div>
        </div>
    </form>

    <?php if ($error): ?><div class="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700"><?= htmlspecialchars($error) ?></div><?php endif; ?>
    <?php if ($correctionNotice): ?><div class="mt-5 p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-800">✨ <?= htmlspecialchars($correctionNotice) ?></div><?php endif; ?>

    <?php if ($answer): ?>
    <section class="card p-6 mt-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div class="flex items-center gap-3"><div class="text-3xl">🧠</div><div><h2 class="font-bold text-xl">Research Vault AI</h2><p class="text-xs muted">Answer grounded in retrieved repository excerpts</p></div></div>
            <?php if ($evidenceStrength): ?>
                <?php
                    $evLevel = (string)($evidenceStrength['level'] ?? 'limited');
                    $evClass = $evLevel === 'strong' ? 'bg-green-100 text-green-800 border-green-200' : ($evLevel === 'moderate' ? 'bg-amber-100 text-amber-800 border-amber-200' : ($evLevel === 'limited' ? 'bg-orange-100 text-orange-800 border-orange-200' : 'bg-red-100 text-red-800 border-red-200'));
                ?>
                <div class="px-3 py-2 rounded-xl border text-xs font-bold <?= $evClass ?>">
                    <?= htmlspecialchars((string)($evidenceStrength['emoji'] ?? '')) ?> Evidence: <?= htmlspecialchars((string)($evidenceStrength['label'] ?? 'Limited')) ?>
                    <?php if ($evidenceResearchCount > 0): ?><span class="font-normal"> · <?= $evidenceResearchCount ?> paper<?= $evidenceResearchCount === 1 ? '' : 's' ?></span><?php endif; ?>
                </div>
            <?php endif; ?>
        </div>
        <?php if ($detectedIntent || $usedConversationContext): ?>
            <div class="mb-4 flex flex-wrap gap-2 text-xs">
                <?php if ($detectedIntent): ?><span class="muted">Question type: <span class="font-semibold text-purple-600"><?= htmlspecialchars((string)($detectedIntent['label'] ?? 'General Research Question')) ?></span></span><?php endif; ?>
                <?php if ($usedConversationContext): ?><span class="px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">↪ Follow-up context used</span><?php endif; ?>
            </div>
        <?php endif; ?>
        <div class="answer"><?= rv_render_ai_answer($answer) ?></div>
    </section>

    <section class="mt-6">
        <div class="mb-3">
            <h2 class="text-xl font-bold">📚 Sources cited</h2>
            <?php if ($sources && (($evidenceStrength['level'] ?? '') === 'insufficient')): ?>
                <p class="text-sm muted mt-1">These papers support parts of the answer, but the indexed evidence does not fully answer the entire question.</p>
            <?php elseif ($sources): ?>
                <p class="text-sm muted mt-1">Only papers explicitly cited as [S1], [S2], etc. in the answer are shown here.</p>
            <?php endif; ?>
        </div>
        <?php if (!$sources): ?>
            <div class="card p-4 muted">The answer did not cite a Research Vault source.</div>
        <?php else: ?>
            <div class="grid md:grid-cols-2 gap-4">
            <?php foreach ($sources as $source): ?>
                <div class="card p-5">
                    <div class="text-xs font-bold text-purple-600">[<?= htmlspecialchars($source['tag']) ?>]</div>
                    <h3 class="font-bold mt-1"><?= htmlspecialchars($source['title']) ?></h3>
                    <p class="muted text-sm mt-1"><?= htmlspecialchars($source['authors']) ?> · <?= (int)$source['year'] ?></p>
                    <?php if (!empty($source['section']) || !empty($source['page_number'])): ?>
                        <p class="text-xs mt-2 text-slate-500">
                            <?= !empty($source['section']) ? 'Section: ' . htmlspecialchars((string)$source['section']) : '' ?>
                            <?= !empty($source['page_number']) ? (!empty($source['section']) ? ' · ' : '') . 'Page ' . (int)$source['page_number'] : '' ?>
                        </p>
                    <?php endif; ?>
                    <a class="inline-block mt-3 text-purple-600 font-semibold" href="research.php?doi=<?= urlencode($source['doi']) ?>">View Research →</a>
                </div>
            <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </section>

    <?php if ($followups): ?>
    <section class="mt-6">
        <h2 class="text-lg font-bold mb-3">💡 Ask a follow-up</h2>
        <div class="grid md:grid-cols-3 gap-3">
            <?php foreach ($followups as $suggestion): ?>
                <button type="button" onclick="document.getElementById('question').value=this.textContent.trim();document.getElementById('question').focus();window.scrollTo({top:0,behavior:'smooth'});" class="card p-4 text-left text-sm hover:border-purple-400"><?= htmlspecialchars((string)$suggestion) ?></button>
            <?php endforeach; ?>
        </div>
    </section>
    <?php endif; ?>
    <?php endif; ?>

    <?php if (!$answer): ?>
    <div class="grid md:grid-cols-3 gap-4 mt-6">
        <?php foreach ([
            'What are the common findings about social media and academic performance?',
            'Which researches discuss artificial intelligence in education?',
            'What methods were used in studies about student learning habits?'
        ] as $suggestion): ?>
        <button type="button" onclick="document.getElementById('question').value=this.textContent.trim();document.getElementById('question').focus()" class="card p-4 text-left hover:border-purple-400"><?= htmlspecialchars($suggestion) ?></button>
        <?php endforeach; ?>
    </div>
    <?php endif; ?>
</div></main></div>
<script>document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light');</script>
</body></html>
