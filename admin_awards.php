<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/research_awards.php';

if ($role !== 'admin') {
    header('Location: dashboard.php');
    exit;
}

$pageTitle = 'Research Awards';
$profilePic = !empty($profilePic) ? $profilePic : 'uploads/default.png';
$csrfToken = rv_csrf_token();

$researches = [];
$researchResult = $conn->query("SELECT id, title, strand, year FROM researches ORDER BY title ASC");
if ($researchResult) $researches = $researchResult->fetch_all(MYSQLI_ASSOC);

$awards = [];
$winnerPhotoReady = rv_awards_has_winner_photo_column($conn);
$awardPhotoSelect = rv_award_photo_select($conn, 'ra');
$awardsResult = $conn->query("SELECT ra.id, ra.research_id, ra.competition_name, ra.award_title, ra.placement, ra.competition_year, ra.description, {$awardPhotoSelect}, ra.created_at,
                                    r.title, r.strand, r.year
                             FROM research_awards ra
                             JOIN researches r ON r.id = ra.research_id
                             ORDER BY ra.competition_year DESC, ra.id DESC");
if ($awardsResult) $awards = $awardsResult->fetch_all(MYSQLI_ASSOC);
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Research Awards</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="assets/css/all-researches.css?v=7">
<link rel="stylesheet" href="assets/css/awards.css?v=2">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-ux.js?v=2" defer></script>
<script src="assets/js/award-photo-cropper.js?v=1" defer></script>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">🌓</button>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel">
    <div class="dashboard-header">
        <div class="header-content">
            <div class="flex items-center gap-4">
                <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500"><img src="<?= htmlspecialchars($profilePic) ?>" alt="Profile Picture" class="w-full h-full object-cover" loading="lazy" decoding="async"></div>
                <div>
                    <div class="text-sm font-bold" style="color:#d97706;">🏅 ADMINISTRATION</div>
                    <h1 class="main-heading">Research Awards</h1>
                    <p class="text-sm mt-1" style="color:var(--text-secondary);">Attach verified competition recognitions to existing Research Vault papers.</p>
                </div>
            </div>
        </div>
    </div>

    <div id="awardAdminRegion" class="rv-award-admin-grid pb-12">
        <section class="modal-filter-section">
            <div class="flex items-center justify-between gap-3 mb-4">
                <div><h2 class="text-xl font-bold">🏆 Add Award</h2><p class="text-sm mt-1" style="color:var(--text-secondary);">Luisaliksik is the default, but this can also record future competitions.</p></div>
                <a href="luisaliksik.php" class="btn-action px-3 py-2 rounded-lg text-sm font-semibold no-underline">View Showcase</a>
            </div>
            <form class="rv-award-form js-award-api-form" data-success="Award added successfully." enctype="multipart/form-data">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                <input type="hidden" name="action" value="add">
                <div>
                    <label for="awardResearch">Research paper</label>
                    <select id="awardResearch" name="research_id" required>
                        <option value="">Choose research…</option>
                        <?php foreach ($researches as $r): ?>
                            <option value="<?= (int)$r['id'] ?>"><?= htmlspecialchars((string)$r['title']) ?> — <?= htmlspecialchars((string)$r['strand']) ?> (<?= (int)$r['year'] ?>)</option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="rv-field-grid">
                    <div><label for="competitionName">Competition</label><input id="competitionName" name="competition_name" maxlength="150" value="Luisaliksik" required></div>
                    <div><label for="competitionYear">Competition year</label><input id="competitionYear" name="competition_year" type="number" min="2000" max="<?= (int)date('Y') + 1 ?>" value="<?= (int)date('Y') ?>" required></div>
                </div>
                <div class="rv-field-grid">
                    <div><label for="awardTitle">Award title</label><input id="awardTitle" name="award_title" maxlength="150" placeholder="e.g. Best Research Paper" required></div>
                    <div><label for="placement">Placement</label><input id="placement" name="placement" maxlength="50" placeholder="e.g. 1st Place"></div>
                </div>
                <div><label for="awardDescription">Description / note</label><textarea id="awardDescription" name="description" rows="3" maxlength="4000" placeholder="Optional recognition details"></textarea></div>
                <div class="rv-award-photo-field">
                    <label for="winnerPhoto">Winners photo</label>
                    <input id="winnerPhoto" name="winner_photo" type="file" accept="image/jpeg,image/png,image/webp" <?= $winnerPhotoReady ? '' : 'disabled' ?>>
                    <p class="rv-award-file-help">JPG, PNG, or WebP · maximum 5 MB. This photo belongs to this specific award record.</p>
                    <?php if (!$winnerPhotoReady): ?><p class="rv-award-schema-warning">⚠️ Run the winner-photo SQL migration first to enable photo uploads.</p><?php endif; ?>
                </div>
                <button type="submit" class="btn-action px-5 py-3 rounded-lg font-bold" style="background:linear-gradient(135deg,#7c3aed,#9333ea);color:white;">🏅 Save Award</button>
            </form>
        </section>

        <section>
            <div class="flex items-end justify-between gap-3 mb-4"><div><h2 class="text-xl font-bold">Current Awards</h2><p class="text-sm mt-1" style="color:var(--text-secondary);"><?= count($awards) ?> award record<?= count($awards) === 1 ? '' : 's' ?></p></div></div>
            <div class="rv-award-manage-list">
            <?php if ($awards): ?>
                <?php foreach ($awards as $award): ?>
                <article class="rv-award-manage-item">
                    <?php if (!empty($award['winner_photo'])): ?>
                        <div class="rv-award-admin-photo"><img src="<?= htmlspecialchars((string)$award['winner_photo']) ?>" alt="Winners photo for <?= htmlspecialchars((string)$award['title']) ?>" loading="lazy" decoding="async"></div>
                    <?php endif; ?>
                    <div class="flex items-start gap-3">
                        <div class="rv-award-medal-lg"><?= rv_award_medal($award['placement'] ?? '', $award['award_title'] ?? '') ?></div>
                        <div class="min-w-0 flex-1"><div class="font-bold"><?= htmlspecialchars((string)$award['title']) ?></div><div class="text-sm mt-1" style="color:var(--text-secondary);"><?= htmlspecialchars((string)$award['competition_name']) ?> <?= (int)$award['competition_year'] ?><?php if (rv_award_summary($award) !== ''): ?> · <?= htmlspecialchars(rv_award_summary($award)) ?><?php endif; ?></div></div>
                    </div>
                    <details class="mt-3">
                        <summary class="cursor-pointer font-semibold" style="color:var(--primary-color);">✏️ Edit award</summary>
                        <form class="rv-award-form js-award-api-form mt-3" enctype="multipart/form-data">
                            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                            <input type="hidden" name="action" value="update">
                            <input type="hidden" name="award_id" value="<?= (int)$award['id'] ?>">
                            <div><label>Research paper</label><select name="research_id" required><?php foreach ($researches as $r): ?><option value="<?= (int)$r['id'] ?>" <?= (int)$r['id'] === (int)$award['research_id'] ? 'selected' : '' ?>><?= htmlspecialchars((string)$r['title']) ?> — <?= htmlspecialchars((string)$r['strand']) ?> (<?= (int)$r['year'] ?>)</option><?php endforeach; ?></select></div>
                            <div class="rv-field-grid"><div><label>Competition</label><input name="competition_name" maxlength="150" value="<?= htmlspecialchars((string)$award['competition_name']) ?>" required></div><div><label>Competition year</label><input name="competition_year" type="number" min="2000" max="<?= (int)date('Y') + 1 ?>" value="<?= (int)$award['competition_year'] ?>" required></div></div>
                            <div class="rv-field-grid"><div><label>Award title</label><input name="award_title" maxlength="150" value="<?= htmlspecialchars((string)$award['award_title']) ?>" required></div><div><label>Placement</label><input name="placement" maxlength="50" value="<?= htmlspecialchars((string)($award['placement'] ?? '')) ?>"></div></div>
                            <div><label>Description / note</label><textarea name="description" rows="2" maxlength="4000"><?= htmlspecialchars((string)($award['description'] ?? '')) ?></textarea></div>
                            <div class="rv-award-photo-field">
                                <label>Winner photo</label>
                                <?php if (!empty($award['winner_photo'])): ?>
                                    <div class="rv-award-current-photo">
                                        <img src="<?= htmlspecialchars((string)$award['winner_photo']) ?>" alt="Current winners photo" loading="lazy" decoding="async">
                                        <label class="rv-award-remove-photo"><input type="checkbox" name="remove_winner_photo" value="1"> Remove current photo</label>
                                    </div>
                                <?php endif; ?>
                                <input name="winner_photo" type="file" accept="image/jpeg,image/png,image/webp" <?= $winnerPhotoReady ? '' : 'disabled' ?>>
                                <p class="rv-award-file-help"><?= !empty($award['winner_photo']) ? 'Choose another image to replace the current photo.' : 'JPG, PNG, or WebP · maximum 5 MB.' ?></p>
                            </div>
                            <button type="submit" class="btn-action px-4 py-2 rounded-lg font-semibold">💾 Update</button>
                        </form>
                    </details>
                    <form class="js-award-api-form rv-award-actions" data-confirm="Remove this award from the research?">
                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                        <input type="hidden" name="action" value="delete">
                        <input type="hidden" name="award_id" value="<?= (int)$award['id'] ?>">
                        <button type="submit" class="px-4 py-2 rounded-lg font-semibold text-sm" style="background:rgba(239,68,68,.12);color:#ef4444;border:1px solid rgba(239,68,68,.28);">🗑️ Remove Award</button>
                    </form>
                </article>
                <?php endforeach; ?>
            <?php else: ?>
                <div class="rv-empty-awards"><div class="text-4xl mb-2">🏅</div><div class="font-bold">No awards yet</div><p class="text-sm mt-2">Add the first Luisaliksik recognition using the form.</p></div>
            <?php endif; ?>
            </div>
        </section>
    </div>
</main>
</div>
<script>
(function(){
 const toggle=document.getElementById('themeToggle');
 const syncThemeIcon=()=>{if(toggle)toggle.textContent=(document.documentElement.getAttribute('data-theme')==='dark'?'☀️':'🌙')};
 syncThemeIcon();
 toggle?.addEventListener('click',()=>{const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);syncThemeIcon();});

 async function refreshAwardsRegion(){
   if(!window.RVUX) return;
   const result=await RVUX.fetchDocument('admin_awards.php',{method:'GET'});
   if(result.res.ok) RVUX.swap('#awardAdminRegion',result.doc,'#awardAdminRegion');
 }
 document.addEventListener('submit',async function(event){
   const form=event.target.closest('.js-award-api-form');
   if(!form) return;
   event.preventDefault();
   if(form.dataset.confirm && !await window.RVUX.confirm({title:'Confirm award action',message:form.dataset.confirm,confirmText:'Continue',tone:/remove|delete/i.test(form.dataset.confirm)?'danger':'default'})) return;
   const submitter=event.submitter;
   window.RVUX?.setBusy(form,true,submitter);
   window.RVUX?.progress(true);
   try{
      const formData=new FormData(form);
      const photoInput=form.querySelector('input[type="file"][name="winner_photo"]');
      const croppedPhoto=window.RVAwardCropper?.getCroppedFile(photoInput);
      if(croppedPhoto) formData.set('winner_photo',croppedPhoto,croppedPhoto.name);
      const response=await fetch('api/research_awards.php',{method:'POST',body:formData,credentials:'same-origin',headers:{'Accept':'application/json'}});
      const data=await response.json().catch(()=>({success:false,message:'Invalid server response.'}));
      if(!response.ok || !data.success) throw new Error(data.message||'Could not update the award.');
      window.RVUX?.toast(data.message||'Award updated.','success');
      await refreshAwardsRegion();
   }catch(error){ window.RVUX?.toast(error.message||'Could not update the award.','error',5000); }
   finally{ window.RVUX?.progress(false); window.RVUX?.setBusy(form,false,submitter); }
 });
})();
</script>
</body>
</html>
