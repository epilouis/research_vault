<?php
/**
 * ResearchVault content protection helpers.
 *
 * Purpose:
 * - issue short-lived, session-bound viewer access tokens
 * - create public-safe trace IDs for watermarks
 * - keep an auditable access log without exposing account details in the watermark
 */

function rv_ensure_research_access_table(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) {
        return $ready;
    }

    $sql = "CREATE TABLE IF NOT EXISTS research_access_logs (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        access_code VARCHAR(24) NOT NULL UNIQUE,
        token_hash CHAR(64) NOT NULL,
        session_hash CHAR(64) NOT NULL,
        user_id INT NOT NULL,
        research_id INT NOT NULL,
        viewed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        last_seen_at DATETIME NULL,
        expires_at DATETIME NOT NULL,
        request_count INT UNSIGNED NOT NULL DEFAULT 0,
        user_agent_hash CHAR(64) NULL,
        INDEX idx_ral_user_viewed (user_id, viewed_at),
        INDEX idx_ral_research_viewed (research_id, viewed_at),
        INDEX idx_ral_expires (expires_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

    try {
        $ready = (bool)$conn->query($sql);
    } catch (Throwable $e) {
        error_log('ResearchVault content protection table error: ' . $e->getMessage());
        $ready = false;
    }

    return $ready;
}

function rv_new_access_code(mysqli $conn): string
{
    for ($i = 0; $i < 8; $i++) {
        $code = 'RV-' . strtoupper(bin2hex(random_bytes(5)));
        $stmt = $conn->prepare('SELECT id FROM research_access_logs WHERE access_code = ? LIMIT 1');
        $stmt->bind_param('s', $code);
        $stmt->execute();
        $exists = $stmt->get_result()->num_rows > 0;
        $stmt->close();
        if (!$exists) {
            return $code;
        }
    }

    throw new RuntimeException('Could not generate a unique access code.');
}

/**
 * Create a short-lived viewer session.
 * The raw token is returned once and only its SHA-256 hash is stored.
 */
function rv_create_research_access(mysqli $conn, int $userId, int $researchId, int $ttlSeconds = 1200): array
{
    if (!rv_ensure_research_access_table($conn)) {
        throw new RuntimeException('Research access logging is unavailable.');
    }

    $ttlSeconds = max(300, min(3600, $ttlSeconds));
    $accessCode = rv_new_access_code($conn);
    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);
    $sessionHash = hash('sha256', session_id());
    $expiresAt = date('Y-m-d H:i:s', time() + $ttlSeconds);
    $userAgent = (string)($_SERVER['HTTP_USER_AGENT'] ?? 'unknown');
    $userAgentHash = hash('sha256', $userAgent);

    $stmt = $conn->prepare(
        'INSERT INTO research_access_logs
         (access_code, token_hash, session_hash, user_id, research_id, viewed_at, expires_at, user_agent_hash)
         VALUES (?, ?, ?, ?, ?, NOW(), ?, ?)'
    );
    $stmt->bind_param('sssiiss', $accessCode, $tokenHash, $sessionHash, $userId, $researchId, $expiresAt, $userAgentHash);
    $stmt->execute();
    $stmt->close();

    return [
        'access_code' => $accessCode,
        'token' => $token,
        'expires_at' => $expiresAt,
        'expires_in' => $ttlSeconds,
    ];
}

/** Validate a viewer token and bind it to the current account + PHP session. */
function rv_validate_research_access(
    mysqli $conn,
    int $userId,
    int $researchId,
    string $accessCode,
    string $token
): bool {
    if (!rv_ensure_research_access_table($conn) || $accessCode === '' || $token === '') {
        return false;
    }

    $tokenHash = hash('sha256', $token);
    $sessionHash = hash('sha256', session_id());

    $stmt = $conn->prepare(
        'SELECT id, token_hash, session_hash, expires_at
         FROM research_access_logs
         WHERE access_code = ? AND user_id = ? AND research_id = ?
         LIMIT 1'
    );
    $stmt->bind_param('sii', $accessCode, $userId, $researchId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$row || !hash_equals((string)$row['token_hash'], $tokenHash) || !hash_equals((string)$row['session_hash'], $sessionHash)) {
        return false;
    }

    $expires = strtotime((string)$row['expires_at']);
    if ($expires === false || $expires < time()) {
        return false;
    }

    $logId = (int)$row['id'];
    $update = $conn->prepare('UPDATE research_access_logs SET last_seen_at = NOW(), request_count = request_count + 1 WHERE id = ?');
    $update->bind_param('i', $logId);
    $update->execute();
    $update->close();

    return true;
}
