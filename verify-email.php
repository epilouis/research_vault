<?php
require_once 'includes/security.php';
require_once 'includes/db.php';
require_once 'includes/email_verification.php';
rv_start_session();

$pendingUserId = (int)($_SESSION['pending_verification_user_id'] ?? 0);
$pendingEmail = (string)($_SESSION['pending_verification_email'] ?? '');
$isLocalDevelopment = rv_is_local_development_host();
$initialResendCooldown = $isLocalDevelopment ? 0 : 45;
if ($pendingUserId <= 0 || $pendingEmail === '') {
    header('Location: signup.php');
    exit;
}
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="dark">
    <title>Verify Email | Research Vault</title>
    <link rel="stylesheet" href="assets/css/email-verification.css?v=2">
</head>
<body>
<main class="verification-shell">
    <section class="verification-card" id="verificationCard" aria-labelledby="verificationTitle">
        <div class="verification-orb" aria-hidden="true"></div>
        <div class="verification-content">
            <div class="verification-mark" aria-hidden="true"><span>✦</span></div>
            <p class="verification-eyebrow">Secure account verification</p>
            <h1 id="verificationTitle">Verify your email</h1>
            <p class="verification-subtitle">Enter the 6-digit verification code we sent to</p>
            <p class="verification-email"><?= htmlspecialchars(rv_mask_email($pendingEmail), ENT_QUOTES, 'UTF-8') ?></p>

            <form id="verificationForm" novalidate>
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">
                <fieldset class="otp-fieldset" id="otpFieldset">
                    <legend class="sr-only">Six-digit verification code</legend>
                    <div class="otp-boxes" id="otpBoxes" role="group" aria-label="Six-digit verification code">
                        <?php for ($i = 0; $i < 6; $i++): ?>
                            <input class="otp-box" inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="one-time-code" aria-label="Digit <?= $i + 1 ?>" data-index="<?= $i ?>">
                        <?php endfor; ?>
                    </div>
                </fieldset>
                <p class="verification-status" id="verificationStatus" role="status" aria-live="polite"></p>
                <button class="verify-button" id="verifyButton" type="submit">Verify code</button>
            </form>

            <div class="resend-area">
                <span>Didn't receive the code?</span>
                <button type="button" class="resend-button" id="resendButton" <?= $initialResendCooldown > 0 ? 'disabled' : '' ?>><?= $initialResendCooldown > 0 ? 'Resend in <span id="resendCountdown">00:45</span>' : 'Resend code' ?></button>
            </div>
            <a class="back-link" href="login.php">Back to login</a>
        </div>

        <div class="success-state" id="successState" aria-live="polite" aria-hidden="true">
            <div class="success-check" aria-hidden="true"><span></span></div>
            <h2>Email verified</h2>
            <p>Your Research Vault account is ready.</p>
        </div>
    </section>
</main>
<script>window.RVVerification={verifyUrl:'api/verification/verify.php',resendUrl:'api/verification/resend.php',initialCooldown:<?= (int)$initialResendCooldown ?>,localDebug:<?= $isLocalDevelopment ? 'true' : 'false' ?>};</script>
<script src="assets/js/email-verification.js?v=4" defer></script>
</body>
</html>
