-- ResearchVault Phase 1: student submission and review workflow
CREATE TABLE IF NOT EXISTS research_submissions (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    title VARCHAR(255) NOT NULL DEFAULT '',
    authors TEXT NULL,
    strand VARCHAR(80) NULL,
    year INT NULL,
    abstract TEXT NULL,
    pdf_path VARCHAR(500) NULL,
    file_hash CHAR(64) NULL,
    status ENUM('draft','pending','revision_required','approved','rejected') NOT NULL DEFAULT 'draft',
    review_notes TEXT NULL,
    reviewer_id INT NULL,
    submitted_at DATETIME NULL,
    reviewed_at DATETIME NULL,
    published_research_id INT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_rs_student_status (student_id, status),
    INDEX idx_rs_status_submitted (status, submitted_at),
    INDEX idx_rs_file_hash (file_hash),
    INDEX idx_rs_published (published_research_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS research_submission_versions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    submission_id INT NOT NULL,
    version_number INT UNSIGNED NOT NULL,
    pdf_path VARCHAR(500) NOT NULL,
    file_hash CHAR(64) NOT NULL,
    uploaded_by INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_rsv_submission_version (submission_id, version_number),
    INDEX idx_rsv_submission_created (submission_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS research_submission_events (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    submission_id INT NOT NULL,
    actor_id INT NOT NULL,
    event_type VARCHAR(40) NOT NULL,
    note TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_rse_submission_created (submission_id, created_at),
    INDEX idx_rse_actor_created (actor_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
