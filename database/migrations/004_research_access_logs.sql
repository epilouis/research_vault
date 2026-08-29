-- ResearchVault Phase 1: protected PDF access audit trail
CREATE TABLE IF NOT EXISTS research_access_logs (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
