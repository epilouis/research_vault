<?php
require_once __DIR__ . '/mailer.php';
require_once __DIR__ . '/schema.php';

function rv_verification_secret(): string
{
    // Verification signing is intentionally sourced from private_config.php.
    $secret = (string)rv_cfg('app', 'verification_secret', null, '');
    if ($secret === '') {
        throw new RuntimeException('Email verification secret is not configured in includes/private_config.php.');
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

function rv_email_verification_schema_assert(mysqli $conn): void
{
    if (!rv_schema_table_exists($conn, 'email_verification_codes')) {
        rv_schema_report_missing('email verification', 'database/migrations/011_email_verification_codes.sql');
        throw new RuntimeException('email_verification_codes table is missing; run database/migrations/011_email_verification_codes.sql.');
    }

    $required = ['id', 'user_id', 'code_hash', 'expires_at', 'attempts', 'used_at', 'last_sent_at', 'created_at'];
    $missing = [];
    foreach ($required as $column) {
        if (!rv_schema_column_exists($conn, 'email_verification_codes', $column)) {
            $missing[] = $column;
        }
    }
    if ($missing) {
        throw new RuntimeException('email_verification_codes is missing required column(s): ' . implode(', ', $missing));
    }
}

/**
 * Create a one-use verification code.
 *
 * $manageTransaction=false is used by signup so user insertion, registration
 * code consumption and OTP creation share one outer transaction.
 * $enforceCooldown=false is used for localhost/private XAMPP development.
 */
function rv_issue_verification_code(
    mysqli $conn,
    int $userId,
    bool $manageTransaction = true,
    bool $enforceCooldown = true
): array {
    if ($userId <= 0) {
        throw new InvalidArgumentException('A valid user id is required to issue a verification code.');
    }

    rv_email_verification_schema_assert($conn);
    $code = rv_generate_verification_code();
    $hash = rv_verification_hash($code);
    $expiresAt = date('Y-m-d H:i:s', time() + 600);
    $started = false;

    try {
        if ($manageTransaction) {
            $conn->begin_transaction();
            $started = true;
        }

        $latest = $conn->prepare('SELECT last_sent_at FROM email_verification_codes WHERE user_id = ? ORDER BY id DESC LIMIT 1 FOR UPDATE');
        if (!$latest) throw new RuntimeException('Verification cooldown lookup prepare failed: ' . $conn->error);
        if (!$latest->bind_param('i', $userId)) throw new RuntimeException('Verification cooldown lookup bind failed: ' . $latest->error);
        if (!$latest->execute()) throw new RuntimeException('Verification cooldown lookup execute failed: ' . $latest->error);
        $last = $latest->get_result()->fetch_assoc();
        $latest->close();

        $retryAfter = 0;
        if ($enforceCooldown && $last) {
            $lastSent = strtotime((string)$last['last_sent_at']) ?: time();
            $retryAfter = max(0, 45 - (time() - $lastSent));
        }
        if ($retryAfter > 0) {
            if ($started) {
                $conn->commit();
                $started = false;
            }
            return ['cooldown' => $retryAfter];
        }

        $invalidate = $conn->prepare('UPDATE email_verification_codes SET used_at = NOW() WHERE user_id = ? AND used_at IS NULL');
        if (!$invalidate) throw new RuntimeException('Verification invalidation prepare failed: ' . $conn->error);
        if (!$invalidate->bind_param('i', $userId)) throw new RuntimeException('Verification invalidation bind failed: ' . $invalidate->error);
        if (!$invalidate->execute()) throw new RuntimeException('Verification invalidation execute failed: ' . $invalidate->error);
        $invalidate->close();

        $insert = $conn->prepare('INSERT INTO email_verification_codes (user_id, code_hash, expires_at, last_sent_at) VALUES (?, ?, ?, NOW())');
        if (!$insert) throw new RuntimeException('Verification insert prepare failed: ' . $conn->error);
        if (!$insert->bind_param('iss', $userId, $hash, $expiresAt)) throw new RuntimeException('Verification insert bind failed: ' . $insert->error);
        if (!$insert->execute()) throw new RuntimeException('Verification insert execute failed: ' . $insert->error);
        $verificationId = (int)$insert->insert_id;
        $insert->close();
        if ($verificationId <= 0) {
            throw new RuntimeException('Verification insert succeeded but no verification id was returned.');
        }

        if ($started) {
            $conn->commit();
            $started = false;
        }
    } catch (Throwable $e) {
        if ($started) {
            $conn->rollback();
        }
        throw $e;
    }

    return ['code' => $code, 'expires_at' => $expiresAt, 'id' => $verificationId];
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
