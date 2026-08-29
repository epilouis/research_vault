<?php
require_once 'includes/auth-check.php';
require_once 'includes/ai.php';

$pageTitle = 'Ask Research Vault';
$question = trim((string)($_GET['q'] ?? ''));
$answer = '';
$sources = [];
$consultedSources = [];
$sourceDisplayMode = 'none';
$repeatQuestionDetected = false;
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
                // An identical repeated question is NOT a follow-up. Using the previous
                // paper context here can accidentally narrow retrieval and make sources
                // disappear on the second run. Exact repeats are searched fresh.
                $normalizeQuestion = static function (string $value): string {
                    $value = rv_ai_lower(trim($value));
                    return preg_replace('/\s+/u', ' ', $value) ?? $value;
                };
                $lastQuestion = (string)($_SESSION['rv_ai_last_question'] ?? '');
                $repeatQuestionDetected = $lastQuestion !== ''
                    && $normalizeQuestion($lastQuestion) === $normalizeQuestion($question);
                $effectiveContextResearchIds = $repeatQuestionDetected ? [] : $contextResearchIds;

                $res = rv_ai_ask($conn, $question, $effectiveContextResearchIds, $answerStyle);
                if ($res['success']) {
                    $answer = (string)($res['answer'] ?? '');
                    $sources = $res['sources'] ?? [];
                    $consultedSources = $res['retrieved_sources'] ?? [];
                    $sourceDisplayMode = $sources ? 'cited' : ($consultedSources ? 'consulted' : 'none');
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
                    $_SESSION['rv_ai_last_question'] = $question;
                    $_SESSION['rv_ai_last_question_at'] = time();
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
<script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ResearchVault — Ask Research Vault</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1">
<script src="assets/js/rv-ux.js?v=1" defer></script>
<style>
:root{--bg:#f8fafc;--card:#fff;--text:#111827;--muted:#64748b}[data-theme="dark"]{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#cbd5e1}*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--text)}.app-container{display:flex;min-height:100vh}.left-panel{width:18rem;position:fixed;inset:0 auto 0 0;background:#7c3aed;padding:1.5rem 1rem;color:white;z-index:20;overflow:auto}.right-panel{margin-left:18rem;width:calc(100% - 18rem);padding:2rem}.load-btn{display:block;padding:.72rem .9rem;border-radius:.75rem;color:white!important;text-decoration:none}.load-btn:hover,.load-btn.active{background:rgba(255,255,255,.18)}.sidebar-close,.sidebar-overlay{display:none}.card{background:var(--card);border:1px solid rgba(148,163,184,.25);border-radius:1rem;box-shadow:0 10px 30px rgba(15,23,42,.06)}.muted{color:var(--muted)}.answer{white-space:pre-wrap;line-height:1.75}.rv-chat-user{margin-top:1.25rem;display:flex;justify-content:flex-end}.rv-chat-user-bubble{max-width:min(760px,88%);padding:.9rem 1rem;border-radius:1rem 1rem .3rem 1rem;background:linear-gradient(135deg,#7c3aed,#8b5cf6);color:#fff;box-shadow:0 8px 22px rgba(124,58,237,.18)}.rv-chat-user-bubble strong{display:block;font-size:.72rem;opacity:.8;margin-bottom:.25rem}.rv-chat-user-bubble p{margin:0;line-height:1.5;color:#fff!important}/* Dark-mode polish for Ask Research Vault */
[data-theme="dark"] .right-panel{color:var(--text)}
[data-theme="dark"] .card{color:var(--text);border-color:rgba(148,163,184,.28);box-shadow:0 12px 32px rgba(0,0,0,.18)}
[data-theme="dark"] #question,
[data-theme="dark"] select[name="answer_style"]{background:#111827!important;color:#f8fafc!important;border-color:#475569!important}
[data-theme="dark"] #question::placeholder{color:#94a3b8!important;opacity:1}
[data-theme="dark"] select[name="answer_style"] option{background:#111827;color:#f8fafc}
[data-theme="dark"] .answer,[data-theme="dark"] .answer strong,[data-theme="dark"] .answer em{color:#f8fafc!important}
[data-theme="dark"] #rvAskDynamic button.card{color:#f8fafc!important}
[data-theme="dark"] .text-slate-900{color:#f8fafc!important}
[data-theme="dark"] .text-slate-700{color:#e2e8f0!important}
[data-theme="dark"] .text-slate-500{color:#94a3b8!important}
[data-theme="dark"] .bg-slate-100{background:rgba(148,163,184,.14)!important}
[data-theme="dark"] .bg-purple-50{background:rgba(88,28,135,.24)!important}
[data-theme="dark"] .bg-purple-100{background:rgba(124,58,237,.18)!important}
[data-theme="dark"] .border-purple-200{border-color:rgba(167,139,250,.35)!important}
[data-theme="dark"] .text-purple-700{color:#c4b5fd!important}
[data-theme="dark"] .text-purple-800{color:#ddd6fe!important}
[data-theme="dark"] .bg-red-50{background:rgba(127,29,29,.28)!important}
[data-theme="dark"] .border-red-200{border-color:rgba(248,113,113,.4)!important}
[data-theme="dark"] .text-red-700{color:#fca5a5!important}
[data-theme="dark"] .bg-amber-50{background:rgba(120,53,15,.22)!important}
[data-theme="dark"] .border-amber-200{border-color:rgba(251,191,36,.34)!important}
[data-theme="dark"] .text-amber-900,[data-theme="dark"] .text-amber-800{color:#fde68a!important}
[data-theme="dark"] .bg-orange-100{background:rgba(154,52,18,.24)!important}
[data-theme="dark"] .text-orange-800{color:#fdba74!important}
[data-theme="dark"] .border-orange-200{border-color:rgba(251,146,60,.38)!important}
[data-theme="dark"] .bg-green-100{background:rgba(20,83,45,.26)!important}
[data-theme="dark"] .text-green-800,[data-theme="dark"] .text-green-700{color:#86efac!important}
[data-theme="dark"] .border-green-200{border-color:rgba(74,222,128,.35)!important}
[data-theme="dark"] .rv-live-status{color:#cbd5e1}
[data-theme="dark"] a.text-purple-600{color:#c084fc!important}
[data-theme="dark"] a.text-purple-600:hover{color:#ddd6fe!important}
.rv-ai-coverage-note{position:relative;overflow:hidden}
.rv-ai-coverage-note:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#f59e0b}
.rv-ai-source-card{transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease}
.rv-ai-source-card:hover{transform:translateY(-1px);border-color:rgba(124,58,237,.45);box-shadow:0 14px 34px rgba(15,23,42,.10)}
@media(max-width:900px){.left-panel{transform:translateX(-100%)}.right-panel{margin-left:0;width:100%;padding:1rem}}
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

    <form method="post" class="card p-5" id="rvAskForm" novalidate>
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
                <button id="rvAskSubmit" class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold">Ask Research Vault ✨</button>
            </div>
        </div>
    </form>
    <div id="rvAskLiveStatus" class="rv-live-status mt-2" aria-live="polite"></div>

    <div id="rvAskDynamic" class="rv-async-region" aria-live="polite">
    <?php if ($_SERVER['REQUEST_METHOD'] === 'POST' && $question !== ''): ?><div class="rv-chat-user"><div class="rv-chat-user-bubble"><strong>You asked</strong><p><?= nl2br(htmlspecialchars($question)) ?></p></div></div><?php endif; ?>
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
        <?php if ($detectedIntent || $usedConversationContext || $repeatQuestionDetected): ?>
            <div class="mb-4 flex flex-wrap gap-2 text-xs">
                <?php if ($detectedIntent): ?><span class="muted">Question type: <span class="font-semibold text-purple-600"><?= htmlspecialchars((string)($detectedIntent['label'] ?? 'General Research Question')) ?></span></span><?php endif; ?>
                <?php if ($usedConversationContext): ?><span class="px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">↪ Follow-up context used</span><?php endif; ?>
                <?php if ($repeatQuestionDetected): ?><span class="px-2 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">↻ Repeated question searched fresh</span><?php endif; ?>
            </div>
        <?php endif; ?>
        <div class="answer"><?= rv_render_ai_answer($answer) ?></div>
    </section>

    <?php
    $displaySources = $sources ?: $consultedSources;
    $sourceCoverage=[];$partialCoverage=[];
    foreach($displaySources as $src){$rid=(int)($src['research_id']??0);if($rid<=0||isset($sourceCoverage[$rid]))continue;$sourceCoverage[$rid]=rv_ai_research_coverage($conn,$rid);if(($sourceCoverage[$rid]['level']??'none')!=='full')$partialCoverage[$rid]=$sourceCoverage[$rid];}
    ?>
    <?php if($partialCoverage): ?>
    <div class="rv-ai-coverage-note mt-5 p-4 pl-5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900"><strong>⚠️ Indexed, but limited AI coverage</strong><div class="text-sm mt-1">The source is in the AI index, but its full PDF may not be searchable yet. Research Vault can only answer from the text actually stored in the AI index.</div><?php foreach($partialCoverage as $cov):?><div class="text-xs mt-1.5">• <?= htmlspecialchars((string)$cov['message']) ?></div><?php endforeach;?></div>
    <?php endif; ?>
    <section class="mt-6">
        <div class="mb-3">
            <h2 class="text-xl font-bold">📚 <?= $sourceDisplayMode === 'consulted' ? 'Sources consulted' : 'Sources cited' ?></h2>
            <?php if ($sources && (($evidenceStrength['level'] ?? '') === 'insufficient')): ?>
                <p class="text-sm muted mt-1">These papers support parts of the answer, but the indexed evidence does not fully answer the entire question.</p>
            <?php elseif ($sources): ?>
                <p class="text-sm muted mt-1">Only papers explicitly cited as [S1], [S2], etc. in the answer are shown here.</p>
            <?php elseif ($consultedSources): ?>
                <p class="text-sm muted mt-1">The model did not attach source tags consistently, so Research Vault is showing the repository excerpts that were supplied to the AI for this answer. These are consulted sources, not claim-level citations.</p>
            <?php endif; ?>
        </div>
        <?php if (!$displaySources): ?>
            <div class="card p-4 muted">No Research Vault source was retrieved strongly enough for this answer.</div>
        <?php else: ?>
            <div class="grid md:grid-cols-2 gap-4">
            <?php foreach ($displaySources as $source): ?>
                <div class="card rv-ai-source-card p-5">
                    <div class="text-xs font-bold text-purple-600">[<?= htmlspecialchars($source['tag']) ?>]</div>
                    <h3 class="font-bold mt-1"><?= htmlspecialchars($source['title']) ?></h3>
                    <p class="muted text-sm mt-1"><?= htmlspecialchars($source['authors']) ?> · <?= (int)$source['year'] ?></p><?php $sc=$sourceCoverage[(int)($source['research_id']??0)]??null; if($sc): ?><div class="mt-2 inline-flex px-2 py-1 rounded-full text-xs font-semibold <?= ($sc['level']??'none')==='full'?'bg-green-100 text-green-700':'bg-amber-100 text-amber-800' ?>"><?= htmlspecialchars((string)$sc['emoji']) ?> <?= htmlspecialchars((string)$sc['label']) ?></div><?php endif; ?>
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
    </div><!-- /#rvAskDynamic -->
</div></main></div>
<script>document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light');</script>
<script id="rv-ask-async-v1">
(function(){
  const form=document.getElementById('rvAskForm');
  const status=document.getElementById('rvAskLiveStatus');
  if(!form||!window.fetch)return;
  let controller=null;
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    const q=form.querySelector('[name="question"]');
    if(!q||q.value.trim().length<5){window.RVUX?.toast('Enter a question with at least 5 characters.','warning');q?.focus();return;}
    const submitter=e.submitter||document.getElementById('rvAskSubmit');
    if(form.dataset.rvSubmitting==='1')return;
    form.dataset.rvSubmitting='1';
    window.RVUX?.setBusy(form,true,submitter);
    if(status)status.innerHTML='<span class="rv-inline-spinner"></span>Research Vault is searching the repository and building an answer…';
    document.getElementById('rvAskDynamic')?.setAttribute('aria-busy','true');
    if(controller)controller.abort();controller=new AbortController();
    try{
      const fd=window.RVUX?RVUX.formData(form,submitter):new FormData(form);
      fd.set('rv_ajax','1');
      const result=await RVUX.fetchDocument(form.action||window.location.href,{method:'POST',body:fd,signal:controller.signal});
      const next=result.doc.querySelector('#rvAskDynamic');
      const current=document.getElementById('rvAskDynamic');
      if(!next||!current)throw new Error('The AI response area could not be refreshed.');
      current.replaceWith(next);
      if(status)status.textContent='';
      const hasError=!!next.querySelector('.bg-red-50');
      RVUX.toast(hasError?'Research Vault could not answer that request.':'Answer ready.',''+(hasError?'error':'success'));
      const answer=next.querySelector('.answer');
      if(answer){answer.setAttribute('tabindex','-1');try{answer.focus({preventScroll:true})}catch(_){}}
    }catch(err){
      if(err&&err.name==='AbortError')return;
      console.error('[Research Vault] Ask async error',err);
      if(status)status.textContent='';
      RVUX?.toast(err?.message||'Could not contact Ask Research Vault.','error',5000);
    }finally{
      form.dataset.rvSubmitting='0';
      window.RVUX?.setBusy(form,false,submitter);
      document.getElementById('rvAskDynamic')?.setAttribute('aria-busy','false');
    }
  });
  const q=form.querySelector('[name="question"]');
  q?.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();form.requestSubmit();}});
})();
</script>
</body></html>
