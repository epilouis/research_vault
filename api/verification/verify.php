<?php
require_once __DIR__ . '/../../includes/db.php';
require_once __DIR__ . '/../../includes/security.php';
require_once __DIR__ . '/../../includes/email_verification.php';
rv_start_session();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    rv_verification_json('server_error', 'Your session token expired. Refresh and try again.');
}

$userId = (int)($_SESSION['pending_verification_user_id'] ?? 0);
$code = trim((string)($_POST['code'] ?? ''));
if ($userId <= 0 || !preg_match('/^\d{6}$/', $code)) {
    rv_verification_json('invalid_code', 'That verification code is incorrect.');
}

try {
    $conn->begin_transaction();
    $userStmt = $conn->prepare('SELECT email, verified FROM users WHERE id = ? LIMIT 1');
    $userStmt->bind_param('i', $userId);
    $userStmt->execute();
    $user = $userStmt->get_result()->fetch_assoc();
    $userStmt->close();

    if (!$user) {
        $conn->rollback();
        rv_verification_json('server_error', 'We could not find that account.');
    }
    if ((int)$user['verified'] === 1) {
        $conn->commit();
        unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
        rv_verification_json('already_verified', 'This email is already verified.');
    }

    $otpStmt = $conn->prepare('SELECT id, code_hash, expires_at, attempts FROM email_verification_codes WHERE user_id = ? AND used_at IS NULL ORDER BY id DESC LIMIT 1 FOR UPDATE');
    $otpStmt->bind_param('i', $userId);
    $otpStmt->execute();
    $otp = $otpStmt->get_result()->fetch_assoc();
    $otpStmt->close();

    if (!$otp || strtotime((string)$otp['expires_at']) < time()) {
        if ($otp) {
            $used = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE id = ?');
            $used->bind_param('i', $otp['id']);
            $used->execute();
            $used->close();
        }
        $conn->commit();
        rv_verification_json('expired', 'This verification code has expired.');
    }

    if ((int)$otp['attempts'] >= 5) {
        $conn->rollback();
        rv_verification_json('too_many_attempts', 'Too many attempts. Send a new verification code.');
    }

    if (!hash_equals((string)$otp['code_hash'], rv_verification_hash($code))) {
        $attempts = (int)$otp['attempts'] + 1;
        $usedAt = $attempts >= 5 ? ', used_at = NOW()' : '';
        $attemptStmt = $conn->prepare("UPDATE email_verification_codes SET attempts = attempts + 1$usedAt WHERE id = ?");
        $attemptStmt->bind_param('i', $otp['id']);
        $attemptStmt->execute();
        $attemptStmt->close();
        $conn->commit();
        rv_verification_json($attempts >= 5 ? 'too_many_attempts' : 'invalid_code', $attempts >= 5 ? 'Too many attempts. Send a new verification code.' : 'That verification code is incorrect.');
    }

    $used = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE id = ? AND used_at IS NULL');
    $used->bind_param('i', $otp['id']);
    $used->execute();
    $marked = $used->affected_rows === 1;
    $used->close();
    if (!$marked) {
        $conn->rollback();
        rv_verification_json('already_verified', 'This verification request has already been completed.');
    }

    $verifyUser = $conn->prepare('UPDATE users SET verified = 1 WHERE id = ? AND verified = 0');
    $verifyUser->bind_param('i', $userId);
    $verifyUser->execute();
    $verifyUser->close();
    $conn->commit();
    unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
    rv_verification_json('success', 'Email verified.');
} catch (Throwable $e) {
    $conn->rollback();
    error_log('Email verification failed: ' . $e->getMessage());
    rv_verification_json('server_error', 'We could not verify the code right now. Please try again.');
}
