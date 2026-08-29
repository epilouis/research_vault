-- ResearchVault Phase 1: comment moderation reports
-- Foreign keys are omitted for compatibility with signed/unsigned legacy IDs.
CREATE TABLE IF NOT EXISTS comment_reports (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    comment_id INT UNSIGNED NOT NULL,
    reporter_id INT UNSIGNED NOT NULL,
    reason ENUM('spam','harassment','inappropriate','misinformation','other') NOT NULL,
    details VARCHAR(500) NULL,
    status ENUM('pending','resolved','dismissed') NOT NULL DEFAULT 'pending',
    reviewed_by INT UNSIGNED NULL,
    reviewed_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_comment_reporter (comment_id, reporter_id),
    INDEX idx_comment_reports_status_created (status, created_at),
    INDEX idx_comment_reports_comment (comment_id),
    INDEX idx_comment_reports_reporter (reporter_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
