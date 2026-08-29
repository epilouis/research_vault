<?php
require_once __DIR__ . '/mailer.php';

function rv_verification_secret(): string
{
    $secret = (string)rv_cfg('app', 'verification_secret', 'RV_VERIFICATION_SECRET', '');
    if ($secret === '') {
        throw new RuntimeException('Email verification secret is not configured.');
    }
    return $secret;
}

function rv_verification_hash(string $code): string
{
    return hash_hmac('sha256', $code, rv_verification_secret());
}

function rv_generate_verification_code(): string
{
    return str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
}

function rv_issue_verification_code(mysqli $conn, int $userId): array
{
    $code = rv_generate_verification_code();
    $hash = rv_verification_hash($code);
    $expiresAt = date('Y-m-d H:i:s', time() + 600);

    $conn->begin_transaction();
    try {
        $latest = $conn->prepare('SELECT last_sent_at FROM email_verification_codes WHERE user_id = ? ORDER BY id DESC LIMIT 1 FOR UPDATE');
        $latest->bind_param('i', $userId);
        $latest->execute();
        $last = $latest->get_result()->fetch_assoc();
        $latest->close();
        $retryAfter = $last ? max(0, 45 - (time() - (strtotime((string)$last['last_sent_at']) ?: time()))) : 0;
        if ($retryAfter > 0) {
            $conn->rollback();
            return ['cooldown' => $retryAfter];
        }

        $invalidate = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE user_id = ? AND used_at IS NULL');
        $invalidate->bind_param('i', $userId);
        $invalidate->execute();
        $invalidate->close();

        $insert = $conn->prepare('INSERT INTO email_verification_codes (user_id, code_hash, expires_at, last_sent_at) VALUES (?, ?, ?, NOW())');
        $insert->bind_param('iss', $userId, $hash, $expiresAt);
        $insert->execute();
        $insert->close();
        $conn->commit();
    } catch (Throwable $e) {
        $conn->rollback();
        throw $e;
    }

    return ['code' => $code, 'expires_at' => $expiresAt];
}

function rv_mask_email(string $email): string
{
    [$local, $domain] = array_pad(explode('@', $email, 2), 2, '');
    if ($local === '' || $domain === '') return 'your email address';
    $visible = strlen($local) <= 2 ? substr($local, 0, 1) : substr($local, 0, 1) . '***' . substr($local, -1);
    return $visible . '@' . $domain;
}

function rv_verification_json(string $status, string $message, array $extra = []): never
{
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(array_merge(['status' => $status, 'message' => $message], $extra));
    exit;
}
