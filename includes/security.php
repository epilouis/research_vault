<?php
require_once __DIR__ . '/config_loader.php';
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
 * Return true for direct local/private XAMPP development requests.
 *
 * Cloudflare / reverse-proxy requests are intentionally treated as production
 * even when PHP sees a private REMOTE_ADDR at the origin.
 */
function rv_ip_is_local_or_private(string $ip): bool
{
    $ip = trim($ip, "[] \t\r\n");
    if ($ip === '') {
        return false;
    }

    // Normalize IPv4-mapped IPv6 addresses such as ::ffff:127.0.0.1.
    if (stripos($ip, '::ffff:') === 0) {
        $mapped = substr($ip, 7);
        if (filter_var($mapped, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
            $ip = $mapped;
        }
    }

    if ($ip === '::1') {
        return true;
    }

    if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
        $parts = array_map('intval', explode('.', $ip));
        return $parts[0] === 10
            || $parts[0] === 127
            || ($parts[0] === 169 && ($parts[1] ?? -1) === 254)
            || ($parts[0] === 172 && isset($parts[1]) && $parts[1] >= 16 && $parts[1] <= 31)
            || ($parts[0] === 192 && ($parts[1] ?? -1) === 168);
    }

    if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)) {
        $packed = @inet_pton($ip);
        if ($packed === false) {
            return false;
        }
        $bytes = array_values(unpack('C*', $packed));
        // fc00::/7 unique-local and fe80::/10 link-local.
        return (($bytes[0] & 0xFE) === 0xFC)
            || ($bytes[0] === 0xFE && (($bytes[1] & 0xC0) === 0x80));
    }

    return false;
}

function rv_is_local_development_host(): bool
{
    // Production providers may place PHP behind a private internal proxy. An
    // explicit production environment always wins over IP/host auto-detection,
    // preventing accidental rate-limit bypass on a live server.
    $environment = strtolower(trim((string)rv_cfg('app', 'environment', 'RV_APP_ENV', 'auto')));
    if (in_array($environment, ['production', 'prod', 'live'], true)) {
        return false;
    }

    // Proxy/tunnel traffic must never inherit the local-development bypass,
    // even when the PHP origin itself is loopback/private or receives Host:
    // localhost. Check forwarding evidence before trusting host/REMOTE_ADDR.
    if (!empty($_SERVER['HTTP_CF_RAY']) || !empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return false;
    }

    foreach ([
        'HTTP_FORWARDED',
        'HTTP_X_FORWARDED_FOR',
        'HTTP_X_FORWARDED_HOST',
        'HTTP_X_FORWARDED_PROTO',
        'HTTP_X_REAL_IP',
        'HTTP_VIA',
    ] as $header) {
        if (!empty($_SERVER[$header])) {
            return false;
        }
    }

    // A local/private host name alone is not enough. The TCP peer itself must
    // also be loopback/private, preventing a public client from spoofing the
    // Host header to disable production throttles.
    $remote = (string)($_SERVER['REMOTE_ADDR'] ?? '');
    if (!rv_ip_is_local_or_private($remote)) {
        return false;
    }

    $host = strtolower(trim((string)($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? '')));
    if ($host !== '') {
        if ($host[0] === '[') {
            $closing = strpos($host, ']');
            if ($closing !== false) {
                $host = substr($host, 1, $closing - 1);
            }
        } elseif (substr_count($host, ':') === 1) {
            $host = preg_replace('/:\d+$/', '', $host) ?? $host;
        }
    }

    if ($host === 'localhost' || $host === '::1' || $host === '127.0.0.1') {
        return true;
    }
    if ($host !== '' && rv_ip_is_local_or_private($host)) {
        return true;
    }

    // Direct private/LAN clients are local development. This also supports
    // custom XAMPP virtual hosts such as researchvault.test because the direct
    // REMOTE_ADDR remains loopback/private and no forwarding headers exist.
    return true;
}

/**
 * Redact common secrets/personal identifiers from server-side auth errors.
 * Keep table/column names and SQL diagnostics visible to the administrator.
 */
function rv_auth_redact_log_message(string $message): string
{
    $message = preg_replace('/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i', '[email-redacted]', $message) ?? $message;
    $message = preg_replace('/\b\d{12}\b/', '[lrn-redacted]', $message) ?? $message;
    $message = preg_replace('/\$2[aby]\$[A-Za-z0-9.\/]{20,}/', '[password-hash-redacted]', $message) ?? $message;
    $message = preg_replace('/\b(password|passwd|pass|secret|token|api[_-]?key)\b\s*[:=]\s*[^\s,;]+/i', '$1=[redacted]', $message) ?? $message;
    return $message;
}

function rv_auth_log_exception(string $context, Throwable $e): void
{
    $detail = rv_auth_redact_log_message($e->getMessage());
    $line = sprintf(
        '%s ResearchVault auth [%s] %s(code=%s): %s',
        date('Y-m-d H:i:s'),
        $context,
        get_class($e),
        (string)$e->getCode(),
        $detail
    );
    error_log($line);

    // Keep a project-local sanitized auth log for XAMPP debugging. It contains
    // no passwords, OTPs, tokens, email addresses, or LRNs. Failure to write
    // this file must never break authentication.
    $logDir = dirname(__DIR__) . '/logs';
    if ((is_dir($logDir) || @mkdir($logDir, 0755, true)) && is_dir($logDir)) {
        @file_put_contents($logDir . '/auth_errors.log', $line . PHP_EOL, FILE_APPEND | LOCK_EX);
    }
}

function rv_auth_local_error_detail(string $stage, Throwable $e): string
{
    if (!rv_is_local_development_host()) {
        return '';
    }
    return $stage . ': ' . rv_auth_redact_log_message($e->getMessage());
}

/**
 * Read-only schema readiness check. Normal requests never CREATE/ALTER tables.
 */
function rv_ensure_rate_limit_table(mysqli $conn): bool
{
    static $ready = null;
    static $reported = false;
    if ($ready !== null) {
        return $ready;
    }

    try {
        $result = $conn->query("SHOW TABLES LIKE 'security_rate_limits'");
        $ready = $result && $result->num_rows > 0;
        if ($result) {
            $result->free();
        }
    } catch (Throwable $e) {
        $ready = false;
        rv_auth_log_exception('rate-limit-schema-check', $e);
    }

    if (!$ready && !$reported) {
        error_log('ResearchVault: security_rate_limits is unavailable; run database/migrations/001_security_rate_limits.sql in production.');
        $reported = true;
    }
    return $ready;
}

/**
 * Consume one request from a fixed-window bucket.
 * Local/private direct XAMPP requests bypass all DB-backed rate limits.
 * Identity is hashed before storage so email/LRN/IP values are not stored in plaintext.
 * Returns: ['allowed' => bool, 'retry_after' => int]
 */
function rv_rate_limit_consume(mysqli $conn, string $action, string $identity, int $limit, int $windowSeconds): array
{
    if (rv_is_local_development_host() || $limit < 1 || $windowSeconds < 1) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    if (!rv_ensure_rate_limit_table($conn)) {
        // Production auth throttling is a required safeguard. Fail closed until
        // migration 001 is deployed; local/private XAMPP already returned above.
        return ['allowed' => false, 'retry_after' => $windowSeconds];
    }

    $normalized = strtolower(trim($identity));
    $bucketKey = hash('sha256', $action . '|' . $normalized);
    $now = time();
    $transactionStarted = false;

    try {
        $conn->begin_transaction();
        $transactionStarted = true;

        $stmt = $conn->prepare("SELECT attempts, window_started_at FROM security_rate_limits WHERE bucket_key = ? FOR UPDATE");
        if (!$stmt) throw new RuntimeException('Rate limit lookup prepare failed: ' . $conn->error);
        if (!$stmt->bind_param('s', $bucketKey)) throw new RuntimeException('Rate limit lookup bind failed: ' . $stmt->error);
        if (!$stmt->execute()) throw new RuntimeException('Rate limit lookup execute failed: ' . $stmt->error);
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();

        if (!$row) {
            $started = date('Y-m-d H:i:s', $now);
            $attempts = 1;
            $insert = $conn->prepare("INSERT INTO security_rate_limits (bucket_key, action_name, attempts, window_started_at) VALUES (?, ?, ?, ?)");
            if (!$insert) throw new RuntimeException('Rate limit insert prepare failed: ' . $conn->error);
            if (!$insert->bind_param('ssis', $bucketKey, $action, $attempts, $started)) throw new RuntimeException('Rate limit insert bind failed: ' . $insert->error);
            if (!$insert->execute()) throw new RuntimeException('Rate limit insert execute failed: ' . $insert->error);
            $insert->close();
            $conn->commit();
            $transactionStarted = false;
            return ['allowed' => true, 'retry_after' => 0];
        }

        $windowStart = strtotime((string)$row['window_started_at']) ?: $now;
        if (($now - $windowStart) >= $windowSeconds) {
            $attempts = 1;
            $started = date('Y-m-d H:i:s', $now);
            $reset = $conn->prepare("UPDATE security_rate_limits SET attempts = ?, window_started_at = ? WHERE bucket_key = ?");
            if (!$reset) throw new RuntimeException('Rate limit reset prepare failed: ' . $conn->error);
            if (!$reset->bind_param('iss', $attempts, $started, $bucketKey)) throw new RuntimeException('Rate limit reset bind failed: ' . $reset->error);
            if (!$reset->execute()) throw new RuntimeException('Rate limit reset execute failed: ' . $reset->error);
            $reset->close();
            $conn->commit();
            $transactionStarted = false;
            return ['allowed' => true, 'retry_after' => 0];
        }

        $currentAttempts = (int)$row['attempts'];
        if ($currentAttempts >= $limit) {
            $retry = max(1, $windowSeconds - ($now - $windowStart));
            $conn->commit();
            $transactionStarted = false;
            return ['allowed' => false, 'retry_after' => $retry];
        }

        $increment = $conn->prepare("UPDATE security_rate_limits SET attempts = attempts + 1 WHERE bucket_key = ?");
        if (!$increment) throw new RuntimeException('Rate limit increment prepare failed: ' . $conn->error);
        if (!$increment->bind_param('s', $bucketKey)) throw new RuntimeException('Rate limit increment bind failed: ' . $increment->error);
        if (!$increment->execute()) throw new RuntimeException('Rate limit increment execute failed: ' . $increment->error);
        $increment->close();
        $conn->commit();
        $transactionStarted = false;

        return ['allowed' => true, 'retry_after' => 0];
    } catch (Throwable $e) {
        if ($transactionStarted) {
            $conn->rollback();
        }
        rv_auth_log_exception('rate-limiter', $e);
        return ['allowed' => true, 'retry_after' => 0];
    }
}

function rv_rate_limit_clear(mysqli $conn, string $action, string $identity): void
{
    if (rv_is_local_development_host() || !rv_ensure_rate_limit_table($conn)) {
        return;
    }
    try {
        $bucketKey = hash('sha256', $action . '|' . strtolower(trim($identity)));
        $stmt = $conn->prepare("DELETE FROM security_rate_limits WHERE bucket_key = ?");
        if (!$stmt) throw new RuntimeException('Rate limit clear prepare failed: ' . $conn->error);
        if (!$stmt->bind_param('s', $bucketKey)) throw new RuntimeException('Rate limit clear bind failed: ' . $stmt->error);
        if (!$stmt->execute()) throw new RuntimeException('Rate limit clear execute failed: ' . $stmt->error);
        $stmt->close();
    } catch (Throwable $e) {
        rv_auth_log_exception('rate-limit-clear', $e);
    }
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
