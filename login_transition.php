<?php
require_once __DIR__ . '/includes/security.php';
rv_start_session();

if (empty($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

if (empty($_SESSION['rv_login_transition'])) {
    header('Location: dashboard.php');
    exit;
}
unset($_SESSION['rv_login_transition']);

$name = trim((string)($_SESSION['name'] ?? ''));
if ($name === '') {
    $name = 'ResearchVault user';
}
?>
<!doctype html>
<html lang="en">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'dark')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Welcome</title>
<link rel="stylesheet" href="assets/css/auth-transitions.css?v=1">
</head>
<body class="rv-session-page rv-login-success-page">
<main class="rv-session-stage" aria-live="polite">
    <div class="rv-session-grid" aria-hidden="true"></div>
    <div class="rv-session-orb rv-session-orb-a" aria-hidden="true"></div>
    <div class="rv-session-orb rv-session-orb-b" aria-hidden="true"></div>

    <section class="rv-session-card rv-session-card--success" id="loginSuccessCard">
        <div class="rv-session-rings" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="rv-session-check" aria-hidden="true"><span></span></div>
        <p class="rv-session-eyebrow">Identity verified</p>
        <h1>Vault unlocked.</h1>
        <p>Welcome back, <strong><?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?></strong>.</p>
        <div class="rv-session-loading"><span></span></div>
        <small>Preparing your ResearchVault workspace…</small>
    </section>
</main>
<script>
(function(){
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(()=>{ window.location.replace('dashboard.php'); }, reduce ? 150 : 1650);
})();
</script>
</body>
</html>
