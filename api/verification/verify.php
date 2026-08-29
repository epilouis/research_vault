<?php
require_once __DIR__ . '/../../includes/db.php';
require_once __DIR__ . '/../../includes/security.php';
require_once __DIR__ . '/../../includes/email_verification.php';
rv_start_session();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    rv_verification_json('server_error', 'Your session token expired. Refresh the verification page and try again.');
}

$userId = (int)($_SESSION['pending_verification_user_id'] ?? 0);
$pendingEmail = strtolower(trim((string)($_SESSION['pending_verification_email'] ?? '')));
$code = trim((string)($_POST['code'] ?? ''));
if ($userId <= 0 || !preg_match('/^\d{6}$/', $code)) {
    rv_verification_json('invalid_code', 'That verification code is incorrect.');
}

$isLocalDevelopment = rv_is_local_development_host();
$transactionStarted = false;
$stage = 'schema check';

try {
    rv_email_verification_schema_assert($conn);

    $stage = 'verification transaction';
    if (!$conn->begin_transaction()) {
        throw new RuntimeException('Could not start verification transaction: ' . $conn->error);
    }
    $transactionStarted = true;

    // Lock the exact pending account. The session email is checked as a second
    // binding so a stale pending user id cannot verify a different account.
    $stage = 'user lookup';
    $userStmt = $conn->prepare('SELECT email, verified FROM users WHERE id = ? LIMIT 1 FOR UPDATE');
    if (!$userStmt) throw new RuntimeException('Verification user lookup prepare failed: ' . $conn->error);
    if (!$userStmt->bind_param('i', $userId)) throw new RuntimeException('Verification user lookup bind failed: ' . $userStmt->error);
    if (!$userStmt->execute()) throw new RuntimeException('Verification user lookup execute failed: ' . $userStmt->error);
    $userStmt->store_result();
    $userStmt->bind_result($accountEmail, $accountVerified);
    $userFound = $userStmt->fetch();
    $userStmt->close();

    if (!$userFound) {
        $conn->rollback();
        $transactionStarted = false;
        unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
        rv_verification_json('server_error', 'We could not find that pending account. Please register again.');
    }

    $accountEmail = strtolower(trim((string)$accountEmail));
    if ($pendingEmail !== '' && !hash_equals($accountEmail, $pendingEmail)) {
        throw new RuntimeException('Pending verification session does not match the account email.');
    }

    // Verification is idempotent. If another request already completed it,
    // treat that as success instead of showing a scary failure.
    if ((int)$accountVerified === 1) {
        $conn->commit();
        $transactionStarted = false;
        unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
        session_regenerate_id(true);
        rv_verification_json('success', 'Email verified.');
    }

    $stage = 'OTP lookup';
    $otpStmt = $conn->prepare('SELECT id, code_hash, expires_at, attempts FROM email_verification_codes WHERE user_id = ? AND used_at IS NULL ORDER BY id DESC LIMIT 1 FOR UPDATE');
    if (!$otpStmt) throw new RuntimeException('Verification OTP lookup prepare failed: ' . $conn->error);
    if (!$otpStmt->bind_param('i', $userId)) throw new RuntimeException('Verification OTP lookup bind failed: ' . $otpStmt->error);
    if (!$otpStmt->execute()) throw new RuntimeException('Verification OTP lookup execute failed: ' . $otpStmt->error);
    $otpStmt->store_result();
    $otpStmt->bind_result($otpId, $otpHash, $otpExpiresAt, $otpAttempts);
    $otpFound = $otpStmt->fetch();
    $otpStmt->close();

    if (!$otpFound) {
        $conn->commit();
        $transactionStarted = false;
        rv_verification_json('missing_code', 'There is no active verification code for this account. Please resend a new code.');
    }

    $otpId = (int)$otpId;
    $attempts = (int)$otpAttempts;
    $otpHash = (string)$otpHash;
    if ($otpId <= 0 || !preg_match('/^[a-f0-9]{64}$/i', $otpHash)) {
        throw new RuntimeException('The active verification record is malformed.');
    }

    if ((strtotime((string)$otpExpiresAt) ?: 0) < time()) {
        $stage = 'expired OTP invalidation';
        $used = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE id = ? AND used_at IS NULL');
        if (!$used) throw new RuntimeException('Expired verification invalidation prepare failed: ' . $conn->error);
        if (!$used->bind_param('i', $otpId)) throw new RuntimeException('Expired verification invalidation bind failed: ' . $used->error);
        if (!$used->execute()) throw new RuntimeException('Expired verification invalidation execute failed: ' . $used->error);
        $used->close();
        $conn->commit();
        $transactionStarted = false;
        rv_verification_json('expired', 'This verification code has expired. Please resend a new code.');
    }

    // Development hosts have no OTP attempt lockout; production keeps 5 tries.
    if (!$isLocalDevelopment && $attempts >= 5) {
        $conn->rollback();
        $transactionStarted = false;
        rv_verification_json('too_many_attempts', 'Too many attempts. Send a new verification code.');
    }

    $stage = 'OTP comparison';
    if (!hash_equals($otpHash, rv_verification_hash($code))) {
        if (!$isLocalDevelopment) {
            $attempts++;
            $usedAtSql = $attempts >= 5 ? ', used_at = NOW()' : '';
            $attemptStmt = $conn->prepare("UPDATE email_verification_codes SET attempts = attempts + 1{$usedAtSql} WHERE id = ?");
            if (!$attemptStmt) throw new RuntimeException('Verification attempt update prepare failed: ' . $conn->error);
            if (!$attemptStmt->bind_param('i', $otpId)) throw new RuntimeException('Verification attempt update bind failed: ' . $attemptStmt->error);
            if (!$attemptStmt->execute()) throw new RuntimeException('Verification attempt update execute failed: ' . $attemptStmt->error);
            $attemptStmt->close();
        }
        $conn->commit();
        $transactionStarted = false;
        if (!$isLocalDevelopment && $attempts >= 5) {
            rv_verification_json('too_many_attempts', 'Too many attempts. Send a new verification code.');
        }
        rv_verification_json('invalid_code', 'That verification code is incorrect.');
    }

    // Mark the account verified first, then consume the OTP in the same
    // transaction. Either both changes commit or neither does.
    $stage = 'user verification update';
    $verifyUser = $conn->prepare('UPDATE users SET verified = 1 WHERE id = ? AND verified = 0');
    if (!$verifyUser) throw new RuntimeException('User verification update prepare failed: ' . $conn->error);
    if (!$verifyUser->bind_param('i', $userId)) throw new RuntimeException('User verification update bind failed: ' . $verifyUser->error);
    if (!$verifyUser->execute()) throw new RuntimeException('User verification update execute failed: ' . $verifyUser->error);
    $updatedUser = $verifyUser->affected_rows;
    $verifyUser->close();

    if ($updatedUser !== 1) {
        // A concurrent request may have completed verification after our first
        // SELECT. Re-check instead of treating affected_rows=0 as corruption.
        $stage = 'user verification recheck';
        $recheck = $conn->prepare('SELECT verified FROM users WHERE id = ? LIMIT 1');
        if (!$recheck) throw new RuntimeException('Verification recheck prepare failed: ' . $conn->error);
        if (!$recheck->bind_param('i', $userId)) throw new RuntimeException('Verification recheck bind failed: ' . $recheck->error);
        if (!$recheck->execute()) throw new RuntimeException('Verification recheck execute failed: ' . $recheck->error);
        $recheck->store_result();
        $recheck->bind_result($verifiedNow);
        $recheckFound = $recheck->fetch();
        $recheck->close();
        if (!$recheckFound || (int)$verifiedNow !== 1) {
            throw new RuntimeException('User verification update did not mark the account verified.');
        }
    }

    $stage = 'OTP consume';
    $used = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE id = ? AND used_at IS NULL');
    if (!$used) throw new RuntimeException('Verification consume prepare failed: ' . $conn->error);
    if (!$used->bind_param('i', $otpId)) throw new RuntimeException('Verification consume bind failed: ' . $used->error);
    if (!$used->execute()) throw new RuntimeException('Verification consume execute failed: ' . $used->error);
    $marked = $used->affected_rows === 1;
    $used->close();
    if (!$marked) {
        throw new RuntimeException('Verification code could not be consumed.');
    }

    if (!$conn->commit()) {
        throw new RuntimeException('Verification commit failed: ' . $conn->error);
    }
    $transactionStarted = false;
    unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
    session_regenerate_id(true);
    rv_verification_json('success', 'Email verified.');
} catch (Throwable $e) {
    if ($transactionStarted) {
        $conn->rollback();
    }
    rv_auth_log_exception('email-verify-' . $stage, $e);
    $detail = rv_auth_local_error_detail($stage, $e);
    rv_verification_json(
        'server_error',
        $detail !== '' ? 'Local verification error — ' . $detail : 'We could not verify the code right now. Please try again.'
    );
}
