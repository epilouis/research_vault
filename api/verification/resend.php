<?php
require_once __DIR__ . '/../../includes/db.php';
require_once __DIR__ . '/../../includes/security.php';
require_once __DIR__ . '/../../includes/email_verification.php';
rv_start_session();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !rv_verify_csrf($_POST['csrf_token'] ?? null)) {
    rv_verification_json('server_error', 'Your session token expired. Refresh and try again.');
}

$userId = (int)($_SESSION['pending_verification_user_id'] ?? 0);
if ($userId <= 0) {
    rv_verification_json('server_error', 'Your verification session has expired. Start again from registration.');
}

$isLocalDevelopment = rv_is_local_development_host();
$stage = 'schema check';

try {
    rv_email_verification_schema_assert($conn);

    $stage = 'user lookup';
    $userStmt = $conn->prepare('SELECT email, verified FROM users WHERE id = ? LIMIT 1');
    if (!$userStmt) throw new RuntimeException('Verification resend user lookup prepare failed: ' . $conn->error);
    if (!$userStmt->bind_param('i', $userId)) throw new RuntimeException('Verification resend user lookup bind failed: ' . $userStmt->error);
    if (!$userStmt->execute()) throw new RuntimeException('Verification resend user lookup execute failed: ' . $userStmt->error);
    $userStmt->store_result();
    $userStmt->bind_result($email, $verified);
    $userFound = $userStmt->fetch();
    $userStmt->close();

    if (!$userFound) rv_verification_json('server_error', 'We could not find that account.');
    if ((int)$verified === 1) rv_verification_json('already_verified', 'This email is already verified.');

    // The shared limiter automatically bypasses direct local/private XAMPP.
    $ipLimit = rv_rate_limit_consume($conn, 'email_verification_resend_ip', rv_client_ip(), 10, 3600);
    $userLimit = rv_rate_limit_consume($conn, 'email_verification_resend_user', (string)$userId, 6, 3600);
    if (!$ipLimit['allowed'] || !$userLimit['allowed']) {
        rv_verification_json('rate_limited', 'Too many resend requests. Please try again later.');
    }

    $stage = 'verification code issue';
    $issued = rv_issue_verification_code($conn, $userId, true, !$isLocalDevelopment);
    if (!empty($issued['cooldown'])) {
        rv_verification_json('rate_limited', 'Please wait before requesting another code.', ['retry_after' => (int)$issued['cooldown']]);
    }

    $stage = 'verification email send';
    if (!sendVerificationCode((string)$email, (string)$issued['code'])) {
        rv_verification_json('server_error', 'We could not send a new code right now. Please try again.');
    }

    rv_verification_json('success', 'New verification code sent.', ['cooldown' => $isLocalDevelopment ? 0 : 45]);
} catch (Throwable $e) {
    rv_auth_log_exception('email-resend-' . $stage, $e);
    $detail = rv_auth_local_error_detail($stage, $e);
    rv_verification_json(
        'server_error',
        $detail !== '' ? 'Local resend error — ' . $detail : 'We could not send a new code right now. Please try again.'
    );
}
