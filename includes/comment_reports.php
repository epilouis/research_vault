<?php
require_once __DIR__ . '/schema.php';
/** Comment reporting helpers for ResearchVault. */

function rv_ensure_comment_reports_table(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) return $ready;

    $columns = ['id', 'comment_id', 'reporter_id', 'reason', 'details', 'status', 'reviewed_by', 'reviewed_at', 'created_at'];
    $ready = rv_schema_table_exists($conn, 'comment_reports');
    if ($ready) {
        foreach ($columns as $column) {
            if (!rv_schema_column_exists($conn, 'comment_reports', $column)) {
                $ready = false;
                break;
            }
        }
    }
    if (!$ready) {
        rv_schema_report_missing('comment reporting', 'database/migrations/003_comment_reports.sql');
    }
    return $ready;
}

function rv_pending_comment_report_count(mysqli $conn): int
{
    if (!rv_ensure_comment_reports_table($conn)) return 0;
    $result = $conn->query("SELECT COUNT(*) AS total FROM comment_reports WHERE status = 'pending'");
    return $result ? (int)$result->fetch_assoc()['total'] : 0;
}
