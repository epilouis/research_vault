-- ResearchVault Phase 1: DB-backed rate limiting
CREATE TABLE IF NOT EXISTS security_rate_limits (
    bucket_key CHAR(64) PRIMARY KEY,
    action_name VARCHAR(64) NOT NULL,
    attempts INT UNSIGNED NOT NULL DEFAULT 0,
    window_started_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_rate_limit_updated (updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
