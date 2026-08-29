<?php
/**
 * ResearchVault security helpers.
 * - hardened PHP sessions
 * - CSRF tokens
 * - DB-backed rate limiting
 * - safer upload type detection
 */

function rv_is_https(): bool
{
    // Direct HTTPS at the PHP origin.
    if (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off') {
        return true;
    }

    // Cloudflare Tunnel terminates HTTPS at Cloudflare and may connect to the
    // local PHP origin over HTTP. Trust the forwarded scheme only when the
    // request also carries Cloudflare-specific headers.
    $isCloudflare = !empty($_SERVER['HTTP_CF_RAY']) || !empty($_SERVER['HTTP_CF_CONNECTING_IP']);
    if ($isCloudflare) {
        $forwardedProto = strtolower(trim((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')));
        if ($forwardedProto !== '') {
            $forwardedProto = trim(explode(',', $forwardedProto, 2)[0]);
            if ($forwardedProto === 'https') {
                return true;
            }
        }

        $cfVisitor = (string)($_SERVER['HTTP_CF_VISITOR'] ?? '');
        if ($cfVisitor !== '') {
            $visitor = json_decode($cfVisitor, true);
            if (is_array($visitor) && strtolower((string)($visitor['scheme'] ?? '')) === 'https') {
                return true;
            }
        }
    }

    return false;
}

function rv_start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.cookie_httponly', '1');
    ini_set('session.cookie_samesite', 'Lax');
    if (rv_is_https()) {
        ini_set('session.cookie_secure', '1');
    }

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => rv_is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_start();
}

function rv_client_ip(): string
{
    // Through Cloudflare Tunnel, REMOTE_ADDR normally identifies the local
    // tunnel connector. Use Cloudflare's original visitor IP only when a
    // Cloudflare-generated request marker is also present.
    if (!empty($_SERVER['HTTP_CF_RAY'])) {
        $cfIp = trim((string)($_SERVER['HTTP_CF_CONNECTING_IP'] ?? ''));
        if ($cfIp !== '' && filter_var($cfIp, FILTER_VALIDATE_IP)) {
            return $cfIp;
        }
    }

    return (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

function rv_csrf_token(): string
{
    rv_start_session();
    if (empty($_SESSION['csrf_token']) || empty($_SESSION['csrf_created_at']) ||
        (time() - (int)$_SESSION['csrf_created_at']) > 3600) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        $_SESSION['csrf_created_at'] = time();
    }
    return $_SESSION['csrf_token'];
}

function rv_verify_csrf(?string $token): bool
{
    rv_start_session();
    $stored = $_SESSION['csrf_token'] ?? '';
    $created = (int)($_SESSION['csrf_created_at'] ?? 0);
    if ($stored === '' || $token === null || $created === 0 || (time() - $created) > 3600) {
        return false;
    }
    return hash_equals($stored, $token);
}

function rv_require_csrf(): void
{
    $token = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null);
    if (!rv_verify_csrf(is_string($token) ? $token : null)) {
        http_response_code(403);
        exit('Invalid or expired request token. Please refresh and try again.');
    }
}

/**
 * Return true when Research Vault is running on localhost or a private LAN IP.
 * Used to keep developer/test rate limits separate from production limits.
 */
function rv_is_local_development_host(): bool
{
    $host = strtolower(trim((string)($_SERVER['SERVER_NAME'] ?? $_SERVER['HTTP_HOST'] ?? '')));
    $host = trim($host, '[]');

    // Remove a :port suffix for regular hostnames / IPv4 addresses.
    if (substr_count($host, ':') === 1) {
        $host = preg_replace('/:\d+$/', '', $host) ?? $host;
    }

    if ($host === 'localhost' || $host === '::1' || $host === '127.0.0.1') {
        return true;
    }

    if (filter_var($host, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
        $parts = array_map('intval', explode('.', $host));
        if ($parts[0] === 10 || $parts[0] === 127) {
            return true;
        }
        if ($parts[0] === 192 && ($parts[1] ?? -1) === 168) {
            return true;
        }
        if ($parts[0] === 172 && isset($parts[1]) && $parts[1] >= 16 && $parts[1] <= 31) {
            return true;
        }
    }

    return false;
}

function rv_ensure_rate_limit_table(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) {
        return $ready;
    }

    $sql = "CREATE TABLE IF NOT EXISTS security_rate_limits (
        bucket_key CHAR(64) PRIMARY KEY,
        action_name VARCHAR(64) NOT NULL,
        attempts INT UNSIGNED NOT NULL DEFAULT 0,
        window_started_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_rate_limit_updated (updated_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

    $ready = (bool)$conn->query($sql);
    return $ready;
}

/**
 * Consume one request from a fixed-window bucket.
 * Identity is hashed before storage so email/LRN/IP values are not stored in plaintext.
 * Returns: ['allowed' => bool, 'retry_after' => int]
 */
function rv_rate_limit_consume(mysqli $conn, string $action, string $identity, int $limit, int $windowSeconds): array
{
    if ($limit < 1 || $windowSeconds < 1) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    if (!rv_ensure_rate_limit_table($conn)) {
        // Do not take the site offline if the DB account cannot CREATE TABLE.
        // Deployment notes include the SQL migration so this should only be temporary.
        error_log('ResearchVault: rate limit table unavailable');
        return ['allowed' => true, 'retry_after' => 0];
    }

    $normalized = strtolower(trim($identity));
    $bucketKey = hash('sha256', $action . '|' . $normalized);
    $now = time();

    $conn->begin_transaction();
    try {
        $stmt = $conn->prepare("SELECT attempts, window_started_at FROM security_rate_limits WHERE bucket_key = ? FOR UPDATE");
        $stmt->bind_param('s', $bucketKey);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();

        if (!$row) {
            $started = date('Y-m-d H:i:s', $now);
            $attempts = 1;
            $insert = $conn->prepare("INSERT INTO security_rate_limits (bucket_key, action_name, attempts, window_started_at) VALUES (?, ?, ?, ?)");
            $insert->bind_param('ssis', $bucketKey, $action, $attempts, $started);
            $insert->execute();
            $insert->close();
            $conn->commit();
            return ['allowed' => true, 'retry_after' => 0];
        }

        $windowStart = strtotime($row['window_started_at']) ?: $now;
        if (($now - $windowStart) >= $windowSeconds) {
            $attempts = 1;
            $started = date('Y-m-d H:i:s', $now);
            $reset = $conn->prepare("UPDATE security_rate_limits SET attempts = ?, window_started_at = ? WHERE bucket_key = ?");
            $reset->bind_param('iss', $attempts, $started, $bucketKey);
            $reset->execute();
            $reset->close();
            $conn->commit();
            return ['allowed' => true, 'retry_after' => 0];
        }

        $currentAttempts = (int)$row['attempts'];
        if ($currentAttempts >= $limit) {
            $retry = max(1, $windowSeconds - ($now - $windowStart));
            $conn->commit();
            return ['allowed' => false, 'retry_after' => $retry];
        }

        $increment = $conn->prepare("UPDATE security_rate_limits SET attempts = attempts + 1 WHERE bucket_key = ?");
        $increment->bind_param('s', $bucketKey);
        $increment->execute();
        $increment->close();
        $conn->commit();

        return ['allowed' => true, 'retry_after' => 0];
    } catch (Throwable $e) {
        $conn->rollback();
        error_log('ResearchVault rate limiter error: ' . $e->getMessage());
        return ['allowed' => true, 'retry_after' => 0];
    }
}

function rv_rate_limit_clear(mysqli $conn, string $action, string $identity): void
{
    if (!rv_ensure_rate_limit_table($conn)) {
        return;
    }
    $bucketKey = hash('sha256', $action . '|' . strtolower(trim($identity)));
    $stmt = $conn->prepare("DELETE FROM security_rate_limits WHERE bucket_key = ?");
    $stmt->bind_param('s', $bucketKey);
    $stmt->execute();
    $stmt->close();
}

/** Detect a file's real MIME type and return a safe extension, or null. */
function rv_safe_image_extension(string $tmpPath): ?string
{
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($tmpPath);
    $map = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/gif' => 'gif',
        'image/webp' => 'webp',
    ];
    return $map[$mime] ?? null;
}
