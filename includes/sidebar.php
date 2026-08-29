<?php
// One sidebar for the entire authenticated ResearchVault app.
$rvSidebarPage = basename($_SERVER['PHP_SELF'] ?? '');
$rvSidebarRole = $role ?? ($_SESSION['role'] ?? 'student');

$rvSubmissionCounts = ['pending' => 0, 'revision_required' => 0];
$rvSidebarUserId = (int)($user_id ?? ($_SESSION['user_id'] ?? 0));
if (isset($conn) && $conn instanceof mysqli && $rvSidebarUserId > 0) {
    require_once __DIR__ . '/submissions.php';
    $rvSubmissionCounts = rv_submission_counts($conn, $rvSidebarUserId, (string)$rvSidebarRole);
}

function rv_sidebar_active(array $pages, string $current): string {
    return in_array($current, $pages, true) ? ' active' : '';
}
?>
<link rel="stylesheet" href="assets/css/rv-design-system.css?v=2">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-design-system.js?v=2" defer></script>
<script src="assets/js/rv-ux.js?v=2" defer></script>
<style id="rv-shared-sidebar-styles">
/* ResearchVault shared navigation: this intentionally overrides per-page legacy sidebar CSS. */
#sidebar.rv-shared-sidebar {
    /* One permanent Research Vault identity in both light and dark mode. */
    --rv-sidebar-top: #7c3aed;
    --rv-sidebar-mid: #6d28d9;
    --rv-sidebar-bottom: #4c1d95;
    --rv-sidebar-item: rgba(255,255,255,.075);
    --rv-sidebar-item-hover: rgba(255,255,255,.145);
    --rv-sidebar-item-active: rgba(255,255,255,.19);
    --rv-sidebar-border: rgba(255,255,255,.13);
    --rv-sidebar-gold: #fbbf24;
    width: 18rem !important;
    height: 100vh !important;
    position: fixed !important;
    inset: 0 auto 0 0 !important;
    z-index: 1000 !important;
    display: flex !important;
    flex-direction: column !important;
    padding: 1.35rem 1rem !important;
    overflow-x: hidden !important;
    overflow-y: auto !important;
    background: linear-gradient(180deg, var(--rv-sidebar-top) 0%, var(--rv-sidebar-mid) 58%, var(--rv-sidebar-bottom) 100%) !important;
    color: #fff !important;
    border-right: 1px solid var(--rv-sidebar-border) !important;
    box-shadow: 4px 0 26px rgba(76,29,149,.24) !important;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,.35) transparent;
}
/* Deliberately keep the SAME sidebar skin when the page theme changes. */
[data-theme="dark"] #sidebar.rv-shared-sidebar,
[data-theme="light"] #sidebar.rv-shared-sidebar {
    background: linear-gradient(180deg, var(--rv-sidebar-top) 0%, var(--rv-sidebar-mid) 58%, var(--rv-sidebar-bottom) 100%) !important;
}
#sidebar.rv-shared-sidebar::before {
    content:"";
    position:absolute;
    top:0; left:0; right:0;
    height:3px;
    background:linear-gradient(90deg,#fbbf24,#a78bfa,#fbbf24);
}
#sidebar.rv-shared-sidebar * { box-sizing:border-box; }
#sidebar .rv-brand { display:flex; align-items:center; gap:.65rem; padding:.35rem .25rem 1rem; margin-bottom:.7rem; border-bottom:1px solid rgba(255,255,255,.14); }
#sidebar .rv-brand-logos { display:flex; flex-shrink:0; }
#sidebar .rv-brand-logos img { width:2.35rem; height:2.35rem; object-fit:cover; border-radius:.7rem; border:2px solid rgba(255,255,255,.24); background:#fff; }
#sidebar .rv-brand-logos img + img { margin-left:-.45rem; }
#sidebar .rv-brand-title { min-width:0; }
#sidebar .rv-brand-title strong { display:block; color:#fff !important; font-size:1.02rem; line-height:1.1; }
#sidebar .rv-brand-title span { display:block; color:rgba(255,255,255,.72) !important; font-size:.68rem; margin-top:.2rem; }
#sidebar .rv-nav-label { color:rgba(255,255,255,.66) !important; font-size:.66rem; font-weight:800; letter-spacing:.1em; text-transform:uppercase; padding:.8rem .8rem .35rem; }
#sidebar .rv-sidebar-nav { flex:1; }
#sidebar .load-btn {
    display:flex !important;
    align-items:center !important;
    gap:.62rem !important;
    width:100% !important;
    min-height:2.65rem !important;
    padding:.72rem .82rem !important;
    margin:0 0 .35rem !important;
    border:1px solid transparent !important;
    border-radius:.78rem !important;
    background:var(--rv-sidebar-item) !important;
    box-shadow:none !important;
    color:#fff !important;
    font-size:.89rem !important;
    font-weight:600 !important;
    text-decoration:none !important;
    transform:none !important;
    transition:background .18s ease,border-color .18s ease,box-shadow .18s ease,transform .18s ease !important;
}
#sidebar .load-btn:hover {
    background:var(--rv-sidebar-item-hover) !important;
    border-color:rgba(255,255,255,.16) !important;
    box-shadow:inset 3px 0 0 rgba(255,255,255,.35) !important;
    transform:translateX(2px) !important;
}
#sidebar .rv-nav-badge { margin-left:auto; min-width:1.35rem; height:1.35rem; padding:0 .35rem; border-radius:999px; display:inline-flex; align-items:center; justify-content:center; background:#fbbf24; color:#4c1d95 !important; font-size:.68rem; font-weight:900; box-shadow:0 3px 10px rgba(15,23,42,.18); }
#sidebar .load-btn.active {
    /* Same active state on Dashboard, AI pages, admin pages, etc. */
    background:var(--rv-sidebar-item-active) !important;
    border-color:rgba(255,255,255,.30) !important;
    box-shadow:inset 4px 0 0 var(--rv-sidebar-gold), 0 8px 18px rgba(46,16,101,.20) !important;
    color:#fff !important;
    transform:none !important;
}
#sidebar .load-btn.active:hover {
    background:rgba(255,255,255,.23) !important;
    transform:none !important;
}
#sidebar .load-btn:focus-visible,
#sidebar-close:focus-visible,
#rv-sidebar-open:focus-visible {
    outline:3px solid #fbbf24 !important;
    outline-offset:3px !important;
}
#sidebar .load-btn.active span:not(.rv-nav-badge) {
    color:#fff !important;
}
#sidebar .rv-logout { background:rgba(239,68,68,.88) !important; margin-top:.65rem !important; }
#sidebar .rv-logout:hover { background:#dc2626 !important; }
#sidebar .rv-sidebar-footer { color:rgba(255,255,255,.8) !important; text-align:center; font-size:.7rem; line-height:1.45; padding:1rem .3rem .2rem; margin-top:.75rem; border-top:1px solid rgba(255,255,255,.14); }
#sidebar .rv-sidebar-footer * { color:inherit !important; }
#sidebar-close {
    display:none !important;
    position:absolute !important;
    top:.8rem !important;
    right:.8rem !important;
    width:2.3rem !important;
    height:2.3rem !important;
    border-radius:999px !important;
    border:1px solid rgba(255,255,255,.22) !important;
    background:rgba(15,23,42,.28) !important;
    color:#fff !important;
    font-size:1.25rem !important;
    align-items:center !important;
    justify-content:center !important;
    cursor:pointer !important;
}
#rv-sidebar-open {
    display:none;
    position:fixed;
    top:1rem;
    left:1rem;
    z-index:1100;
    width:2.8rem;
    height:2.8rem;
    border:0;
    border-radius:.8rem;
    color:white;
    font-size:1.2rem;
    cursor:pointer;
    background:linear-gradient(135deg,#7c3aed,#f59e0b);
    box-shadow:0 7px 22px rgba(124,58,237,.3);
}
#overlay.sidebar-overlay {
    position:fixed !important;
    inset:0 !important;
    z-index:990 !important;
    display:block !important;
    background:rgba(15,23,42,.58) !important;
    opacity:0 !important;
    visibility:hidden !important;
    transition:opacity .2s ease,visibility .2s ease !important;
}
#overlay.sidebar-overlay.open { opacity:1 !important; visibility:visible !important; }
/* Legacy page hamburgers are replaced by one shared mobile trigger. */
.hamburger { display:none !important; }
@media (min-width:901px) {
    .right-panel { margin-left:18rem !important; }
}
@media (max-width:900px) {
    #sidebar.rv-shared-sidebar { transform:translateX(-102%) !important; transition:transform .24s ease !important; width:17.5rem !important; }
    #sidebar.rv-shared-sidebar.open { transform:translateX(0) !important; }
    #sidebar-close { display:flex !important; }
    #rv-sidebar-open { display:flex !important; align-items:center; justify-content:center; }
    .right-panel { margin-left:0 !important; width:100% !important; padding-top:4.5rem !important; }
    body.mobile-open { overflow:hidden !important; }
}
</style>

<button id="rv-sidebar-open" type="button" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">☰</button>
<aside id="sidebar" class="left-panel rv-shared-sidebar" aria-label="Main navigation">
    <button id="sidebar-close" type="button" aria-label="Close navigation">×</button>

    <div class="rv-brand">
        <div class="rv-brand-logos">
            <img src="logo.png" alt="ResearchVault logo">
            <img src="logo 3.jpg" alt="School logo">
        </div>
        <div class="rv-brand-title">
            <strong>ResearchVault</strong>
            <span>Research Repository</span>
        </div>
    </div>

    <nav class="rv-sidebar-nav">
        <div class="rv-nav-label">Workspace</div>
        <a href="dashboard.php" class="load-btn<?= rv_sidebar_active(['dashboard.php'], $rvSidebarPage); ?>">🏠 <span>Dashboard</span></a>
        <a href="all_researches.php" class="load-btn<?= rv_sidebar_active(['all_researches.php','research.php','view_research.php'], $rvSidebarPage); ?>">📚 <span>All Researches</span></a>
        <a href="luisaliksik.php" class="load-btn<?= rv_sidebar_active(['luisaliksik.php'], $rvSidebarPage); ?>">🏆 <span>Luisaliksik Winners</span></a>
        <?php if ($rvSidebarRole === 'student'): ?>
            <a href="student_submit_research.php" class="load-btn<?= rv_sidebar_active(['student_submit_research.php'], $rvSidebarPage); ?>">📤 <span>Submit Research</span></a>
            <a href="my_submissions.php" class="load-btn<?= rv_sidebar_active(['my_submissions.php'], $rvSidebarPage); ?>">📂 <span>My Submissions</span><?php if (($rvSubmissionCounts['revision_required'] ?? 0) > 0): ?><span class="rv-nav-badge"><?= (int)$rvSubmissionCounts['revision_required'] ?></span><?php endif; ?></a>
        <?php endif; ?>
        <a href="semantic_search.php" class="load-btn<?= rv_sidebar_active(['semantic_search.php'], $rvSidebarPage); ?>">🔎 <span>AI Smart Search</span></a>
        <a href="ask_research_vault.php" class="load-btn<?= rv_sidebar_active(['ask_research_vault.php'], $rvSidebarPage); ?>">🧠 <span>Ask Research Vault</span></a>

        <?php if ($rvSidebarRole === 'admin'): ?>
            <div class="rv-nav-label">Administration</div>
            <a href="admin_submission_reviews.php" class="load-btn<?= rv_sidebar_active(['admin_submission_reviews.php','submission_review.php'], $rvSidebarPage); ?>">📥 <span>Submission Review</span><?php if (($rvSubmissionCounts['pending'] ?? 0) > 0): ?><span class="rv-nav-badge"><?= (int)$rvSubmissionCounts['pending'] ?></span><?php endif; ?></a>
            <a href="upload_research.php" class="load-btn<?= rv_sidebar_active(['upload_research.php'], $rvSidebarPage); ?>">⬆️ <span>Upload Research</span></a>
            <a href="adminpanel.php" class="load-btn<?= rv_sidebar_active(['adminpanel.php'], $rvSidebarPage); ?>">🛡️ <span>Admin Panel</span></a>
            <a href="admin_awards.php" class="load-btn<?= rv_sidebar_active(['admin_awards.php'], $rvSidebarPage); ?>">🏅 <span>Research Awards</span></a>
            <a href="create_admin.php" class="load-btn<?= rv_sidebar_active(['create_admin.php'], $rvSidebarPage); ?>">👑 <span>Create Admin</span></a>
            <a href="admin_comment_reports.php" class="load-btn<?= rv_sidebar_active(['admin_comment_reports.php'], $rvSidebarPage); ?>">🚩 <span>Comment Reports</span></a>
            <a href="admin_research_access.php" class="load-btn<?= rv_sidebar_active(['admin_research_access.php'], $rvSidebarPage); ?>">🔏 <span>Research Access Logs</span></a>
            <a href="admin_feedback.php" class="load-btn<?= rv_sidebar_active(['admin_feedback.php'], $rvSidebarPage); ?>">📊 <span>Feedback Analytics</span></a>
            <a href="admin_social.php" class="load-btn<?= rv_sidebar_active(['admin_social.php'], $rvSidebarPage); ?>">🔗 <span>Social Links</span></a>
            <a href="admin_ai_index.php" class="load-btn<?= rv_sidebar_active(['admin_ai_index.php'], $rvSidebarPage); ?>">🧠 <span>AI Research Index</span></a>
            <a href="ai_diagnostics.php" class="load-btn<?= rv_sidebar_active(['ai_diagnostics.php'], $rvSidebarPage); ?>">🩺 <span>AI Diagnostics</span></a>
        <?php endif; ?>

        <div class="rv-nav-label">Account</div>
        <a href="edit_profile.php" class="load-btn<?= rv_sidebar_active(['edit_profile.php'], $rvSidebarPage); ?>">✨ <span>Edit Profile</span></a>
        <a href="about.php" class="load-btn<?= rv_sidebar_active(['about.php'], $rvSidebarPage); ?>">ℹ️ <span>About</span></a>
        <a href="logout_feedback.php" class="load-btn rv-logout">🚪 <span>Logout</span></a>
    </nav>

    <footer class="rv-sidebar-footer">
        © <?= date('Y'); ?> Luis Y. Ferrer Jr. Senior High School
        <div>Empowering Research Excellence</div>
    </footer>
</aside>
<div id="overlay" class="sidebar-overlay" aria-hidden="true"></div>

<script>
(function () {
    function initRvSidebar() {
         const sidebar = document.getElementById('sidebar');
         const overlay = document.getElementById('overlay');
         const openBtn = document.getElementById('rv-sidebar-open');
         const closeBtn = document.getElementById('sidebar-close');
         let lastFocused = null;
         if (!sidebar || !overlay) return;

         const open = () => {
             lastFocused = document.activeElement;
             sidebar.classList.add('open');
             overlay.classList.add('open');
             document.body.classList.add('mobile-open');
             overlay.setAttribute('aria-hidden', 'false');
             if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
             if (closeBtn) closeBtn.focus();
         };
         const close = () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
             document.body.classList.remove('mobile-open');
             overlay.setAttribute('aria-hidden', 'true');
             if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
             if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus({ preventScroll: true });
             lastFocused = null;
         };

        if (openBtn) openBtn.addEventListener('click', open);
        if (closeBtn) closeBtn.addEventListener('click', close);
         overlay.addEventListener('click', close);
         sidebar.querySelectorAll('a').forEach(link => {
             if (link.classList.contains('active')) link.setAttribute('aria-current', 'page');
             link.addEventListener('click', () => { if (window.innerWidth <= 900) close(); });
         });
         document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
        window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initRvSidebar);
    else initRvSidebar();
})();
</script>
