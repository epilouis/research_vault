<?php
/** Comment reporting helpers for ResearchVault. */

function rv_ensure_comment_reports_table(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) return $ready;

    // Avoid foreign keys because legacy installations may use different signed/unsigned
    // definitions for comments.id and users.id. Application queries still validate IDs.
    $sql = "CREATE TABLE IF NOT EXISTS comment_reports (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

    try {
        $ready = (bool)$conn->query($sql);
    } catch (Throwable $e) {
        $ready = false;
        error_log('ResearchVault: comment_reports table unavailable: ' . $e->getMessage());
    }
    return $ready;
}

function rv_pending_comment_report_count(mysqli $conn): int
{
    if (!rv_ensure_comment_reports_table($conn)) return 0;
    $result = $conn->query("SELECT COUNT(*) AS total FROM comment_reports WHERE status = 'pending'");
    return $result ? (int)$result->fetch_assoc()['total'] : 0;
}
