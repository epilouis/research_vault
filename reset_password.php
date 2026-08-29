<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/password_reset.php';

$error = $success = '';
$email = (string)($_SESSION['reset_email_verified'] ?? '');

if (!rv_password_reset_is_authorized($email)) {
    rv_password_reset_clear_session();
    header('Location: forgot_password.php?expired=1');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $newPassword = (string)($_POST['password'] ?? '');
    $confirmPassword = (string)($_POST['confirm_password'] ?? '');
    $stage = 'password validation';

    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = 'Your session token expired. Refresh and try again.';
    } elseif ($newPassword === '' || $confirmPassword === '') {
        $error = 'Please fill in all fields.';
    } elseif (strlen($newPassword) < 8) {
        $error = 'Password must be at least 8 characters long.';
    } elseif (strlen($newPassword) > 256) {
        $error = 'Password is too long.';
    } elseif (!preg_match('/[A-Za-z]/', $newPassword) || !preg_match('/\d/', $newPassword)) {
        $error = 'Password must contain at least one letter and one number.';
    } elseif ($newPassword !== $confirmPassword) {
        $error = 'Passwords do not match.';
    } else {
        $transactionStarted = false;
        try {
            if (!rv_schema_column_exists($conn, 'users', 'email') || !rv_schema_column_exists($conn, 'users', 'password_hash')) {
                throw new RuntimeException('users table must contain email and password_hash columns for password recovery.');
            }

            $stage = 'password hashing';
            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            if (!is_string($hashedPassword) || $hashedPassword === '') {
                throw new RuntimeException('Password hashing failed.');
            }

            $stage = 'password update transaction';
            $conn->begin_transaction();
            $transactionStarted = true;

            $updateStmt = $conn->prepare('UPDATE users SET password_hash = ? WHERE email = ?');
            if (!$updateStmt) throw new RuntimeException('Password update preparation failed: ' . $conn->error);
            if (!$updateStmt->bind_param('ss', $hashedPassword, $email)) throw new RuntimeException('Password update binding failed: ' . $updateStmt->error);
            if (!$updateStmt->execute()) throw new RuntimeException('Password update failed: ' . $updateStmt->error);
            $updatedAccounts = $updateStmt->affected_rows;
            $updateStmt->close();
            if ($updatedAccounts !== 1) {
                throw new RuntimeException('Password update did not update exactly one account.');
            }

            // Production OTP rows are one-use and are cleaned after reset.
            // Local XAMPP may intentionally run without migration 013.
            if (rv_password_reset_schema_ready($conn)) {
                $stage = 'OTP cleanup';
                $clearOtp = $conn->prepare('DELETE FROM password_reset_otps WHERE email = ?');
                if (!$clearOtp) throw new RuntimeException('Password reset cleanup preparation failed: ' . $conn->error);
                if (!$clearOtp->bind_param('s', $email)) throw new RuntimeException('Password reset cleanup binding failed: ' . $clearOtp->error);
                if (!$clearOtp->execute()) throw new RuntimeException('Password reset cleanup failed: ' . $clearOtp->error);
                $clearOtp->close();
            }

            $conn->commit();
            $transactionStarted = false;
            rv_password_reset_clear_session();
            session_regenerate_id(true);
            $_SESSION['password_reset_success'] = true;
            header('Location: reset_success.php');
            exit;
        } catch (Throwable $e) {
            if ($transactionStarted) {
                $conn->rollback();
            }
            rv_auth_log_exception('password-reset-update-' . $stage, $e);
            $detail = rv_auth_local_error_detail($stage, $e);
            $error = $detail !== ''
                ? 'Local password reset error — ' . $detail
                : "We couldn't reset your password right now. Please try again later.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Set New Password - ResearchVault</title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/password-reset-form.css?v=2">
    <link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
    <script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
    <section class="reset-card">
        <div class="reset-orb"></div>
        <header class="reset-header">
            <div class="reset-mark"><i class="fas fa-key"></i></div>
            <p class="reset-eyebrow">Password recovery</p>
            <h1>Create a new password</h1>
            <p class="reset-subtitle">Choose a strong password you haven't used here before.</p>
        </header>

        <div class="verified-email"><i class="fas fa-shield-check"></i> Verified for: <?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?></div>

        <?php if (!empty($error)): ?>
            <div class="error-box" role="alert"><i class="fas fa-exclamation-circle"></i><span><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></span></div>
        <?php endif; ?>

        <form method="POST" action="" id="resetPasswordForm" class="reset-form">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">

            <div class="form-group">
                <label for="password"><i class="fas fa-lock"></i> New password</label>
                <div class="password-wrap">
                    <input type="password" id="password" name="password" required maxlength="256" minlength="8" class="form-input" autocomplete="new-password" placeholder="At least 8 characters">
                    <button type="button" class="toggle-password" data-password-toggle="password" aria-label="Show password"><i class="fas fa-eye"></i></button>
                </div>
            </div>

            <div class="form-group">
                <label for="confirm_password"><i class="fas fa-lock"></i> Confirm password</label>
                <div class="password-wrap">
                    <input type="password" id="confirm_password" name="confirm_password" required maxlength="256" minlength="8" class="form-input" autocomplete="new-password" placeholder="Repeat your new password">
                    <button type="button" class="toggle-password" data-password-toggle="confirm_password" aria-label="Show password"><i class="fas fa-eye"></i></button>
                </div>
            </div>

            <div class="strength-panel" aria-live="polite">
                <div class="strength-meter"><div class="strength-fill" id="strengthFill"></div></div>
                <div class="requirements">
                    <div class="requirement" id="reqLength"><i class="far fa-circle"></i><span>At least 8 characters</span></div>
                    <div class="requirement" id="reqLetter"><i class="far fa-circle"></i><span>Contains a letter</span></div>
                    <div class="requirement" id="reqNumber"><i class="far fa-circle"></i><span>Contains a number</span></div>
                    <div class="requirement" id="reqMatch"><i class="far fa-circle"></i><span>Passwords match</span></div>
                </div>
            </div>

            <button type="submit" class="reset-button" id="resetButton">
                <span class="button-label"><i class="fas fa-wand-magic-sparkles"></i> Reset Password</span>
                <span class="button-loader" aria-hidden="true"></span>
            </button>
        </form>

        <div class="back-link"><a href="login.php"><i class="fas fa-arrow-left"></i> Back to login</a></div>
    </section>
    <script src="assets/js/password-reset-form.js?v=2" defer></script>
</body>
</html>
