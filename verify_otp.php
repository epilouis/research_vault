<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/password_reset.php';

$email = (string)($_SESSION['reset_email'] ?? '');
$error = '';
$isLocalRecovery = rv_is_local_development_host();

if ($email === '') {
    header('Location: forgot_password.php');
    exit;
}

$maxAttempts = RV_PASSWORD_RESET_MAX_ATTEMPTS;
$lockoutSeconds = 900;

if ($isLocalRecovery) {
    unset($_SESSION['otp_attempts'], $_SESSION['otp_attempts_email'], $_SESSION['otp_attempts_first_time']);
} elseif (!isset($_SESSION['otp_attempts']) || ($_SESSION['otp_attempts_email'] ?? '') !== $email) {
    $_SESSION['otp_attempts'] = 0;
    $_SESSION['otp_attempts_email'] = $email;
    $_SESSION['otp_attempts_first_time'] = time();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $otp = trim((string)($_POST['otp'] ?? ''));
    $stage = 'OTP validation';

    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Your session token expired. Refresh and try again.';
    } elseif (!preg_match('/^\d{6}$/', $otp)) {
        $error = 'Enter the 6-digit OTP from your email.';
    } elseif (!$isLocalRecovery && !rv_password_reset_schema_ready($conn)) {
        rv_schema_report_missing('password recovery', 'database/migrations/013_password_reset_otps.sql');
        $error = 'Password recovery is temporarily unavailable. Please contact the administrator.';
    } else {
        $ipLimit = rv_rate_limit_consume($conn, 'otp_verify_ip', rv_client_ip(), 20, 900);
        $emailLimit = rv_rate_limit_consume($conn, 'otp_verify_email', $email, 5, 900);

        if (!$ipLimit['allowed'] || !$emailLimit['allowed']) {
            $error = 'Too many attempts. Please request a new OTP and try again later.';
        } else {
            if (!$isLocalRecovery) {
                if (time() - (int)($_SESSION['otp_attempts_first_time'] ?? 0) > $lockoutSeconds) {
                    $_SESSION['otp_attempts'] = 0;
                    $_SESSION['otp_attempts_first_time'] = time();
                }
                if ((int)($_SESSION['otp_attempts'] ?? 0) >= $maxAttempts) {
                    $error = 'Too many attempts. Please request a new OTP and try again in 15 minutes.';
                }
            }

            if ($error === '') {
                $verified = false;
                $verifiedOtpId = 0;
                $transactionStarted = false;

                try {
                    if ($isLocalRecovery) {
                        $stage = 'local OTP verification';
                        $localHash = (string)($_SESSION['local_reset_otp_hash'] ?? '');
                        $localExpires = (int)($_SESSION['local_reset_otp_expires'] ?? 0);
                        $verified = $localHash !== ''
                            && $localExpires >= time()
                            && password_verify($otp, $localHash);
                    } else {
                        $stage = 'OTP lookup';
                        $conn->begin_transaction();
                        $transactionStarted = true;

                        $stmt = $conn->prepare('SELECT id, otp_hash FROM password_reset_otps WHERE email = ? AND expires_at > NOW() AND used_at IS NULL ORDER BY id DESC LIMIT 1 FOR UPDATE');
                        if (!$stmt) throw new RuntimeException('Password reset OTP lookup preparation failed: ' . $conn->error);
                        if (!$stmt->bind_param('s', $email)) throw new RuntimeException('Password reset OTP lookup binding failed: ' . $stmt->error);
                        if (!$stmt->execute()) throw new RuntimeException('Password reset OTP lookup failed: ' . $stmt->error);
                        $stmt->store_result();
                        $stmt->bind_result($otpId, $otpHash);
                        $hasOtp = $stmt->fetch();
                        $stmt->close();

                        if ($hasOtp && password_verify($otp, (string)$otpHash)) {
                            $stage = 'OTP consume';
                            $otpId = (int)$otpId;
                            $invalidate = $conn->prepare('UPDATE password_reset_otps SET used_at = NOW() WHERE id = ? AND used_at IS NULL');
                            if (!$invalidate) throw new RuntimeException('Password reset OTP invalidation preparation failed: ' . $conn->error);
                            if (!$invalidate->bind_param('i', $otpId)) throw new RuntimeException('Password reset OTP invalidation binding failed: ' . $invalidate->error);
                            if (!$invalidate->execute()) throw new RuntimeException('Password reset OTP invalidation failed: ' . $invalidate->error);
                            $verified = $invalidate->affected_rows === 1;
                            $verifiedOtpId = $verified ? $otpId : 0;
                            $invalidate->close();
                        }

                        $conn->commit();
                        $transactionStarted = false;
                    }
                } catch (Throwable $e) {
                    if ($transactionStarted) {
                        $conn->rollback();
                    }
                    rv_auth_log_exception('password-reset-verify-' . $stage, $e);
                    $detail = rv_auth_local_error_detail($stage, $e);
                    $error = $detail !== ''
                        ? 'Local OTP verification error — ' . $detail
                        : "We couldn't verify that OTP right now. Please try again later.";
                }

                if ($verified) {
                    unset($_SESSION['otp_attempts'], $_SESSION['otp_attempts_email'], $_SESSION['otp_attempts_first_time']);
                    unset($_SESSION['local_reset_otp_hash'], $_SESSION['local_reset_otp_expires']);
                    rv_rate_limit_clear($conn, 'otp_verify_email', $email);

                    session_regenerate_id(true);
                    rv_password_reset_authorize_session($email, $verifiedOtpId);
                    header('Location: reset_password.php');
                    exit;
                }

                if ($error === '') {
                    if ($isLocalRecovery) {
                        $error = 'Invalid or expired OTP. Try again or request a new OTP.';
                    } else {
                        $_SESSION['otp_attempts'] = (int)($_SESSION['otp_attempts'] ?? 0) + 1;
                        $remaining = max(0, $maxAttempts - (int)$_SESSION['otp_attempts']);
                        $error = $remaining > 0
                            ? "Invalid or expired OTP. {$remaining} attempt(s) remaining."
                            : 'Too many attempts. Please request a new OTP and try again in 15 minutes.';
                    }
                }
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify OTP</title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/password-reset-verify.css?v=2">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
    <main class="verification-shell">
        <section class="verification-card" id="verificationCard">
            <div class="verification-orb"></div>
            <div class="verification-content">
                <div class="verification-mark"><i class="fas fa-unlock-keyhole"></i></div>
                <p class="verification-eyebrow">Secure password recovery</p>
                <h1>Verify your OTP</h1>
                <p class="verification-subtitle">Enter the 6-digit code we sent to</p>
                <p class="verification-email"><?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?></p>

                <form method="POST" id="otpVerificationForm" novalidate>
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">
                    <input type="hidden" name="otp" id="otpHidden" value="">

                    <fieldset class="otp-fieldset" id="otpFieldset">
                        <legend class="sr-only">Six-digit password reset code</legend>
                        <div class="otp-boxes <?= $error !== '' ? 'invalid' : '' ?>" id="otpBoxes" role="group" aria-label="Six-digit password reset code">
                            <?php for ($i = 0; $i < 6; $i++): ?>
                                <div class="otp-cell">
                                    <input class="otp-box" inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="one-time-code" aria-label="Digit <?= $i + 1 ?>" data-index="<?= $i ?>">
                                </div>
                            <?php endfor; ?>
                        </div>
                    </fieldset>

                    <p class="verification-status<?= $error !== '' ? '' : '' ?>" id="verificationStatus"><?= $error !== '' ? htmlspecialchars($error, ENT_QUOTES, 'UTF-8') : '' ?></p>

                    <button class="verify-button" id="verifyButton" type="submit">Verify &amp; Continue</button>
                </form>

                <div class="resend-area">
                    <span>Need a fresh code?</span>
                    <a href="forgot_password.php" class="resend-link"><i class="fas fa-redo"></i> Request new OTP</a>
                </div>

                <a class="back-link" href="login.php"><i class="fas fa-arrow-left"></i> Back to login</a>
            </div>
        </section>
    </main>
    <script>
        window.RVPasswordResetVerify = {
            initialError: <?= json_encode($error, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?>
        };
    </script>
    <script src="assets/js/password-reset-verify.js?v=2" defer></script>
</body>
</html>
