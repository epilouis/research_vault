<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/research_awards.php';

$pageTitle = 'Luisaliksik Awards';
$profilePic = !empty($profilePic) ? $profilePic : 'uploads/default.png';
$selectedYear = isset($_GET['competition_year']) && $_GET['competition_year'] !== '' ? (int)$_GET['competition_year'] : null;
$selectedStrand = trim($_GET['strand'] ?? '');
$selectedAward = trim($_GET['award_title'] ?? '');
$awardsReady = rv_awards_table_exists($conn);

$yearRows = [];
$strandRows = [];
$awardTitleRows = [];
$awardRows = [];
$stats = ['winner_count' => 0, 'award_count' => 0, 'year_count' => 0];

if ($awardsReady) {
    $yearResult = $conn->query("SELECT DISTINCT competition_year FROM research_awards WHERE LOWER(competition_name) = 'luisaliksik' ORDER BY competition_year DESC");
    if ($yearResult) $yearRows = $yearResult->fetch_all(MYSQLI_ASSOC);

    $strandResult = $conn->query("SELECT DISTINCT r.strand FROM research_awards ra JOIN researches r ON r.id = ra.research_id WHERE LOWER(ra.competition_name) = 'luisaliksik' AND r.strand IS NOT NULL AND r.strand <> '' ORDER BY r.strand");
    if ($strandResult) $strandRows = $strandResult->fetch_all(MYSQLI_ASSOC);

    $awardTitleResult = $conn->query("SELECT DISTINCT award_title FROM research_awards WHERE LOWER(competition_name) = 'luisaliksik' AND award_title IS NOT NULL AND award_title <> '' ORDER BY award_title");
    if ($awardTitleResult) $awardTitleRows = $awardTitleResult->fetch_all(MYSQLI_ASSOC);

    $where = ["LOWER(ra.competition_name) = 'luisaliksik'"];
    $params = [];
    $types = '';
    if ($selectedYear !== null) {
        $where[] = 'ra.competition_year = ?';
        $params[] = $selectedYear;
        $types .= 'i';
    }
    if ($selectedStrand !== '') {
        $where[] = 'r.strand = ?';
        $params[] = $selectedStrand;
        $types .= 's';
    }
    if ($selectedAward !== '') {
        $where[] = 'ra.award_title = ?';
        $params[] = $selectedAward;
        $types .= 's';
    }

    $awardPhotoSelect = rv_award_photo_select($conn, 'ra');
    $sql = "SELECT ra.id AS award_id, ra.research_id, ra.competition_name, ra.award_title, ra.placement,
                   ra.competition_year, ra.description, {$awardPhotoSelect}, ra.created_at,
                   r.title, r.authors, r.abstract, r.strand, r.year, r.doi, r.uploaded_at,
                   CONCAT_WS(' ', u.first_name, NULLIF(u.middle_name, ''), u.last_name) AS uploader
            FROM research_awards ra
            JOIN researches r ON r.id = ra.research_id
            LEFT JOIN users u ON u.id = r.user_id
            WHERE " . implode(' AND ', $where) . "
            ORDER BY ra.competition_year DESC, r.title ASC, ra.id DESC";
    $stmt = $conn->prepare($sql);
    if ($params) $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $awardRows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    $stmt->close();

    $statsResult = $conn->query("SELECT COUNT(DISTINCT research_id) AS winner_count, COUNT(*) AS award_count, COUNT(DISTINCT competition_year) AS year_count FROM research_awards WHERE LOWER(competition_name) = 'luisaliksik'");
    if ($statsResult) $stats = $statsResult->fetch_assoc() ?: $stats;
}

// One research card per competition year, while preserving multiple recognitions in that year.
$yearGroups = [];
foreach ($awardRows as $row) {
    $year = (int)$row['competition_year'];
    $rid = (int)$row['research_id'];
    if (!isset($yearGroups[$year][$rid])) {
        $yearGroups[$year][$rid] = [
            'research' => $row,
            'awards' => [],
            'winner_photo' => null,
            'best_rank' => 99,
        ];
    }
    $award = [
        'id' => $row['award_id'],
        'research_id' => $rid,
        'competition_name' => $row['competition_name'],
        'award_title' => $row['award_title'],
        'placement' => $row['placement'],
        'competition_year' => $row['competition_year'],
        'description' => $row['description'],
        'winner_photo' => $row['winner_photo'] ?? null,
        'created_at' => $row['created_at'],
    ];
    $yearGroups[$year][$rid]['awards'][] = $award;
    $rank = rv_award_rank($award['placement'] ?? '', $award['award_title'] ?? '');
    $yearGroups[$year][$rid]['best_rank'] = min($yearGroups[$year][$rid]['best_rank'], $rank);
    if ($yearGroups[$year][$rid]['winner_photo'] === null && !empty($award['winner_photo'])) {
        $yearGroups[$year][$rid]['winner_photo'] = $award['winner_photo'];
    }
}

krsort($yearGroups);
foreach ($yearGroups as &$entries) {
    foreach ($entries as &$entry) {
        usort($entry['awards'], static function(array $a, array $b): int {
            $rankCmp = rv_award_rank($a['placement'] ?? '', $a['award_title'] ?? '') <=> rv_award_rank($b['placement'] ?? '', $b['award_title'] ?? '');
            if ($rankCmp !== 0) return $rankCmp;
            return ((int)$b['id']) <=> ((int)$a['id']);
        });
    }
    unset($entry);
    uasort($entries, static function(array $a, array $b): int {
        $rankCmp = ($a['best_rank'] ?? 99) <=> ($b['best_rank'] ?? 99);
        if ($rankCmp !== 0) return $rankCmp;
        return strcasecmp((string)$a['research']['title'], (string)$b['research']['title']);
    });
}
unset($entries);

$totalVisible = 0;
foreach ($yearGroups as $entries) $totalVisible += count($entries);
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Luisaliksik Awards</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="assets/css/all-researches.css?v=7">
<link rel="stylesheet" href="assets/css/awards.css?v=4">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">🌓</button>
<div class="app-container">
    <?php include 'includes/sidebar.php'; ?>
    <main class="right-panel">
        <section class="rv-luisaliksik-hero">
            <div class="rv-luisaliksik-hero-copy">
                <div class="rv-luisaliksik-eyebrow">🏆 LUISALIKSIK RESEARCH SHOWCASE</div>
                <h1>Celebrating research that went beyond the classroom.</h1>
                <p>Research Vault preserves not only completed studies, but also the achievements earned by student researchers in Luisaliksik.</p>
                <div class="rv-hero-actions">
                    <a href="#awardArchive" class="rv-hero-primary">Explore awardees ↓</a>
                    <?php if (($role ?? '') === 'admin'): ?><a href="admin_awards.php" class="rv-hero-secondary">🏅 Manage awards</a><?php endif; ?>
                </div>
            </div>
            <div class="rv-luisaliksik-trophy" aria-hidden="true"><span>🏆</span><small>Research excellence<br>preserved in the Vault</small></div>
        </section>

        <div class="rv-stat-grid rv-award-stat-grid">
            <a href="#awardArchive" class="rv-stat-card rv-stat-link"><div class="rv-stat-icon">📚</div><div class="rv-stat-number"><?= (int)$stats['winner_count'] ?></div><div class="text-sm" style="color:var(--text-secondary);">Award-winning papers</div></a>
            <div class="rv-stat-card"><div class="rv-stat-icon">🏅</div><div class="rv-stat-number"><?= (int)$stats['award_count'] ?></div><div class="text-sm" style="color:var(--text-secondary);">Luisaliksik recognitions</div></div>
            <div class="rv-stat-card"><div class="rv-stat-icon">📅</div><div class="rv-stat-number"><?= (int)$stats['year_count'] ?></div><div class="text-sm" style="color:var(--text-secondary);">Competition years archived</div></div>
        </div>

        <section class="rv-award-filter-panel">
            <div>
                <div class="rv-filter-kicker">FIND A RECOGNIZED STUDY</div>
                <h2>Browse the achievement archive</h2>
            </div>
            <form method="GET" id="luisaliksikFilters" class="rv-award-filter-grid">
                <div>
                    <label for="competitionYear">Competition year</label>
                    <select class="form-input w-full" name="competition_year" id="competitionYear">
                        <option value="">All years</option>
                        <?php foreach ($yearRows as $yr): ?>
                            <option value="<?= (int)$yr['competition_year'] ?>" <?= $selectedYear === (int)$yr['competition_year'] ? 'selected' : '' ?>><?= (int)$yr['competition_year'] ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div>
                    <label for="strand">Strand</label>
                    <select class="form-input w-full" name="strand" id="strand">
                        <option value="">All strands</option>
                        <?php foreach ($strandRows as $sr): ?>
                            <option value="<?= htmlspecialchars((string)$sr['strand']) ?>" <?= $selectedStrand === (string)$sr['strand'] ? 'selected' : '' ?>><?= htmlspecialchars((string)$sr['strand']) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div>
                    <label for="awardTitle">Recognition</label>
                    <select class="form-input w-full" name="award_title" id="awardTitle">
                        <option value="">All recognitions</option>
                        <?php foreach ($awardTitleRows as $ar): ?>
                            <option value="<?= htmlspecialchars((string)$ar['award_title']) ?>" <?= $selectedAward === (string)$ar['award_title'] ? 'selected' : '' ?>><?= htmlspecialchars((string)$ar['award_title']) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="rv-filter-actions">
                    <button class="btn-action" type="submit">🔎 Apply</button>
                    <a class="btn-action no-underline" id="clearLuisaliksikFilters" href="luisaliksik.php">Clear</a>
                </div>
            </form>
            <div class="rv-filter-result-count"><strong id="visibleAwardCount"><?= (int)$totalVisible ?></strong> <?= $totalVisible === 1 ? 'research paper' : 'research papers' ?> shown</div>
        </section>

        <div id="showcaseResults" class="rv-showcase-results">
            <?php if (!$awardsReady): ?>
                <div class="rv-empty-awards"><div class="text-5xl mb-3">🛠️</div><h2 class="text-xl font-bold">Awards feature is not ready yet</h2><p class="mt-2">The <code>research_awards</code> table has not been detected. An administrator needs to finish the awards database setup first.</p></div>
            <?php elseif (!$yearGroups): ?>
                <div class="rv-empty-awards"><div class="text-5xl mb-3">🏆</div><h2 class="text-xl font-bold">No Luisaliksik awardees found</h2><p class="mt-2">Try another filter, or ask an administrator to add a verified award record.</p></div>
            <?php else: ?>
                <div id="awardArchive" class="rv-year-archive">
                    <?php foreach ($yearGroups as $competitionYear => $entries): ?>
                        <section class="rv-year-section">
                            <div class="rv-year-heading">
                                <div><span class="rv-year-label">LUISALIKSIK</span><h2><?= (int)$competitionYear ?> Awardees</h2><p><?= count($entries) ?> recognized <?= count($entries) === 1 ? 'research paper' : 'research papers' ?> preserved in Research Vault.</p></div>
                                <div class="rv-year-medal-cluster" aria-hidden="true"><span>🥇</span><span>🥈</span><span>🥉</span></div>
                            </div>

                            <div class="rv-award-gallery-grid">
                                <?php foreach ($entries as $entry): $r = $entry['research']; $topAward = $entry['awards'][0]; $rank = (int)$entry['best_rank']; ?>
                                    <article class="rv-award-card rv-award-gallery-card <?= $rank <= 1 ? 'rv-award-featured' : '' ?>">
                                        <div class="rv-winner-photo-wrap">
                                            <?php if (!empty($entry['winner_photo'])): ?>
                                                <img class="rv-winner-photo" src="<?= htmlspecialchars((string)$entry['winner_photo']) ?>" alt="Luisaliksik winners for <?= htmlspecialchars((string)$r['title']) ?>" loading="lazy" decoding="async">
                                            <?php else: ?>
                                                <div class="rv-winner-photo-placeholder"><span>👥</span><strong>Winners photo</strong><small>Photo not yet uploaded</small></div>
                                            <?php endif; ?>
                                            <div class="rv-winner-photo-shade"></div>
                                            <div class="rv-winner-photo-medal"><?= rv_award_medal($topAward['placement'] ?? '', $topAward['award_title'] ?? '') ?></div>
                                            <div class="rv-winner-photo-label"><?= htmlspecialchars(trim((string)($topAward['placement'] ?: $topAward['award_title']))) ?></div>
                                        </div>

                                        <div class="rv-award-card-body">
                                            <div class="rv-award-card-top">
                                                <div class="rv-award-medal-lg"><?= rv_award_medal($topAward['placement'] ?? '', $topAward['award_title'] ?? '') ?></div>
                                                <div class="min-w-0">
                                                    <div class="text-xs font-bold uppercase tracking-wide" style="color:#d97706;">Luisaliksik Awardee · <?= (int)$competitionYear ?></div>
                                                    <h3 class="rv-award-title"><?= htmlspecialchars((string)$r['title']) ?></h3>
                                                    <p class="rv-award-authors">✍️ <?= htmlspecialchars((string)$r['authors']) ?></p>
                                                </div>
                                            </div>

                                            <div class="rv-award-badges">
                                                <?php foreach ($entry['awards'] as $award): ?>
                                                    <span class="rv-award-badge rv-award-luisaliksik"><span class="rv-award-medal"><?= rv_award_medal($award['placement'] ?? '', $award['award_title'] ?? '') ?></span><span><?= htmlspecialchars(rv_award_summary($award)) ?></span></span>
                                                <?php endforeach; ?>
                                            </div>

                                            <div class="rv-award-meta">
                                                <span class="rv-award-chip">🎓 <?= htmlspecialchars((string)$r['strand']) ?></span>
                                                <span class="rv-award-chip">📅 Research year <?= (int)$r['year'] ?></span>
                                            </div>

                                            <?php
                                            $achievementNote = '';
                                            foreach ($entry['awards'] as $award) {
                                                if (!empty($award['description'])) { $achievementNote = trim((string)$award['description']); break; }
                                            }
                                            ?>
                                            <?php if ($achievementNote !== ''): ?><div class="rv-achievement-note"><span>✨</span><p><?= nl2br(htmlspecialchars($achievementNote)) ?></p></div><?php endif; ?>
                                            <?php if (!empty($r['abstract'])): ?><p class="rv-award-abstract"><?= htmlspecialchars(substr((string)$r['abstract'], 0, 260)) ?><?= strlen((string)$r['abstract']) > 260 ? '…' : '' ?></p><?php endif; ?>

                                            <div class="rv-award-card-footer">
                                                <a href="research.php?doi=<?= urlencode((string)$r['doi']) ?>" class="rv-view-research">📖 View Research <span>→</span></a>
                                            </div>
                                        </div>
                                    </article>
                                <?php endforeach; ?>
                            </div>
                        </section>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </main>
</div>
<script>
(function(){
 const toggle=document.getElementById('themeToggle');
 const apply=()=>{const t=document.documentElement.getAttribute('data-theme')||'light';if(toggle)toggle.textContent=t==='dark'?'☀️':'🌙'};
 apply();
 toggle?.addEventListener('click',()=>{const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);apply();});

 const form=document.getElementById('luisaliksikFilters');
 const clear=document.getElementById('clearLuisaliksikFilters');
 let requestController=null;
 async function loadShowcase(url){
   requestController?.abort(); requestController=new AbortController();
   document.documentElement.classList.add('rv-awards-loading');
   try{
     const response=await fetch(url,{headers:{'X-Requested-With':'XMLHttpRequest'},signal:requestController.signal,credentials:'same-origin'});
     if(!response.ok) throw new Error('Unable to load awards.');
     const html=await response.text();
     const doc=new DOMParser().parseFromString(html,'text/html');
     const next=doc.getElementById('showcaseResults');
     const nextCount=doc.getElementById('visibleAwardCount');
     if(!next) throw new Error('Showcase response is incomplete.');
     document.getElementById('showcaseResults').innerHTML=next.innerHTML;
     const currentCount=document.getElementById('visibleAwardCount');
     if(currentCount&&nextCount) currentCount.textContent=nextCount.textContent;
     history.replaceState({},'',url);
   }catch(error){
     if(error.name!=='AbortError') window.RVUX?.toast?.(error.message||'Could not update the showcase.','error');
   }finally{document.documentElement.classList.remove('rv-awards-loading');}
 }
 form?.addEventListener('submit',e=>{e.preventDefault(); const qs=new URLSearchParams(new FormData(form)); [...qs.keys()].forEach(k=>{if(!qs.get(k))qs.delete(k)}); loadShowcase('luisaliksik.php'+(qs.toString()?'?'+qs.toString():''));});
 form?.querySelectorAll('select').forEach(el=>el.addEventListener('change',()=>form.requestSubmit()));
 clear?.addEventListener('click',e=>{e.preventDefault(); form?.reset(); loadShowcase('luisaliksik.php');});
})();
</script>
</body>
</html>
