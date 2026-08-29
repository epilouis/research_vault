<?php
require_once __DIR__ . '/../../includes/db.php';
require_once __DIR__ . '/../../includes/security.php';
require_once __DIR__ . '/../../includes/email_verification.php';
rv_start_session();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    rv_verification_json('server_error', 'Your session token expired. Refresh and try again.');
}

$userId = (int)($_SESSION['pending_verification_user_id'] ?? 0);
if ($userId <= 0) rv_verification_json('server_error', 'Your verification session has expired. Start again from registration.');

try {
    $userStmt = $conn->prepare('SELECT email, verified FROM users WHERE id = ? LIMIT 1');
    $userStmt->bind_param('i', $userId);
    $userStmt->execute();
    $user = $userStmt->get_result()->fetch_assoc();
    $userStmt->close();
    if (!$user) rv_verification_json('server_error', 'We could not find that account.');
    if ((int)$user['verified'] === 1) rv_verification_json('already_verified', 'This email is already verified.');

    $ipLimit = rv_rate_limit_consume($conn, 'email_verification_resend_ip', rv_client_ip(), 10, 3600);
    $userLimit = rv_rate_limit_consume($conn, 'email_verification_resend_user', (string)$userId, 6, 3600);
    if (!$ipLimit['allowed'] || !$userLimit['allowed']) rv_verification_json('rate_limited', 'Too many resend requests. Please try again later.');

    $issued = rv_issue_verification_code($conn, $userId);
    if (!empty($issued['cooldown'])) rv_verification_json('rate_limited', 'Please wait before requesting another code.', ['retry_after' => (int)$issued['cooldown']]);
    if (!sendVerificationCode((string)$user['email'], (string)$issued['code'])) rv_verification_json('server_error', 'We could not send a new code right now. Please try again.');
    rv_verification_json('success', 'New verification code sent.', ['cooldown' => 45]);
} catch (Throwable $e) {
    error_log('Email verification resend failed: ' . $e->getMessage());
    rv_verification_json('server_error', 'We could not send a new code right now. Please try again.');
}
