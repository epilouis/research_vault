<?php
require_once 'includes/security.php';
rv_start_session();
if (empty($_SESSION['password_reset_success'])) {
    header('Location: login.php');
    exit;
}
unset($_SESSION['password_reset_success']);
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset Complete - ResearchVault</title>
    <link rel="stylesheet" href="assets/css/password-reset-success.css?v=2">
</head>
<body>
    <main class="success-card">
        <div class="success-ring" aria-hidden="true"><span class="success-check"></span></div>
        <p class="success-eyebrow">Recovery complete</p>
        <h1>Password secured.</h1>
        <p>Your new password is active. Your old password can no longer be used to sign in.</p>
        <div class="countdown">Returning to login in <strong id="redirectCountdown">4</strong>s</div>
        <a href="login.php" class="login-button"><span>Go to login</span><i class="fas fa-arrow-right"></i></a>
    </main>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js"></script>
    <script src="assets/js/password-reset-success.js?v=2" defer></script>
</body>
</html>
