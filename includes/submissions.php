<?php
/**
 * Student Research Submission & Review workflow helpers.
 *
 * Drafts and review copies live separately from the published `researches` table.
 * Nothing becomes part of the public repository until an administrator approves it.
 */

function rv_ensure_submission_schema(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) return $ready;

    $queries = [
        "CREATE TABLE IF NOT EXISTS research_submissions (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",

        "CREATE TABLE IF NOT EXISTS research_submission_versions (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            submission_id INT NOT NULL,
            version_number INT UNSIGNED NOT NULL,
            pdf_path VARCHAR(500) NOT NULL,
            file_hash CHAR(64) NOT NULL,
            uploaded_by INT NOT NULL,
            created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE KEY uq_rsv_submission_version (submission_id, version_number),
            INDEX idx_rsv_submission_created (submission_id, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",

        "CREATE TABLE IF NOT EXISTS research_submission_events (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            submission_id INT NOT NULL,
            actor_id INT NOT NULL,
            event_type VARCHAR(40) NOT NULL,
            note TEXT NULL,
            created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_rse_submission_created (submission_id, created_at),
            INDEX idx_rse_actor_created (actor_id, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
    ];

    try {
        foreach ($queries as $sql) $conn->query($sql);
        $ready = true;
    } catch (Throwable $e) {
        error_log('ResearchVault submission schema error: ' . $e->getMessage());
        $ready = false;
    }

    return $ready;
}

function rv_submission_status_label(string $status): string
{
    $labels = [
        'draft' => 'Draft',
        'pending' => 'Pending Review',
        'revision_required' => 'Revision Required',
        'approved' => 'Approved',
        'rejected' => 'Rejected',
    ];
    return $labels[$status] ?? ucfirst(str_replace('_', ' ', $status));
}

function rv_submission_can_edit(string $status): bool
{
    return in_array($status, ['draft', 'revision_required'], true);
}

function rv_submission_add_event(mysqli $conn, int $submissionId, int $actorId, string $eventType, ?string $note = null): void
{
    if (!rv_ensure_submission_schema($conn)) return;
    $stmt = $conn->prepare('INSERT INTO research_submission_events (submission_id, actor_id, event_type, note) VALUES (?, ?, ?, ?)');
    $stmt->bind_param('iiss', $submissionId, $actorId, $eventType, $note);
    $stmt->execute();
    $stmt->close();
}

function rv_submission_next_version(mysqli $conn, int $submissionId): int
{
    $stmt = $conn->prepare('SELECT COALESCE(MAX(version_number), 0) + 1 AS next_version FROM research_submission_versions WHERE submission_id = ?');
    $stmt->bind_param('i', $submissionId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    return max(1, (int)($row['next_version'] ?? 1));
}

function rv_submission_add_version(mysqli $conn, int $submissionId, int $userId, string $pdfPath, string $hash): int
{
    $version = rv_submission_next_version($conn, $submissionId);
    $stmt = $conn->prepare('INSERT INTO research_submission_versions (submission_id, version_number, pdf_path, file_hash, uploaded_by) VALUES (?, ?, ?, ?, ?)');
    $stmt->bind_param('iissi', $submissionId, $version, $pdfPath, $hash, $userId);
    $stmt->execute();
    $stmt->close();
    return $version;
}

function rv_find_duplicate_submission(mysqli $conn, string $hash, int $excludeSubmissionId = 0): ?array
{
    if (!preg_match('/^[a-f0-9]{64}$/', $hash)) return null;

    if ($excludeSubmissionId > 0) {
        $stmt = $conn->prepare("SELECT id, title, status FROM research_submissions WHERE file_hash = ? AND id <> ? AND status <> 'rejected' LIMIT 1");
        $stmt->bind_param('si', $hash, $excludeSubmissionId);
    } else {
        $stmt = $conn->prepare("SELECT id, title, status FROM research_submissions WHERE file_hash = ? AND status <> 'rejected' LIMIT 1");
        $stmt->bind_param('s', $hash);
    }
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    return $row ?: null;
}

function rv_submission_pdf_absolute_path(string $storedPath): ?string
{
    if ($storedPath === '') return null;
    $base = realpath(dirname(__DIR__) . '/uploads/submissions');
    $file = realpath(dirname(__DIR__) . '/' . ltrim($storedPath, '/\\'));
    if ($base === false || $file === false || !is_file($file)) return null;
    $prefix = rtrim($base, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
    return strncmp($file, $prefix, strlen($prefix)) === 0 ? $file : null;
}

/** @return array{ok:bool,errors:array,hash:?string} */
function rv_validate_submission_pdf(array $file): array
{
    $errors = [];
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return ['ok' => false, 'errors' => ['Please choose a PDF file to upload.'], 'hash' => null];
    }

    if ((int)($file['size'] ?? 0) > 10 * 1024 * 1024) {
        $errors[] = 'The PDF must be 10 MB or smaller.';
    }

    $extension = strtolower(pathinfo((string)($file['name'] ?? ''), PATHINFO_EXTENSION));
    if ($extension !== 'pdf') $errors[] = 'Only PDF files are allowed.';

    $tmp = (string)($file['tmp_name'] ?? '');
    if ($tmp === '' || !is_file($tmp)) {
        $errors[] = 'The uploaded PDF could not be read.';
    } else {
        try {
            $finfo = new finfo(FILEINFO_MIME_TYPE);
            $mime = (string)$finfo->file($tmp);
            if ($mime !== 'application/pdf') $errors[] = 'The uploaded file is not a valid PDF.';
        } catch (Throwable $e) {
            error_log('ResearchVault submission MIME check failed: ' . $e->getMessage());
        }

        $fh = @fopen($tmp, 'rb');
        $signature = $fh ? fread($fh, 5) : '';
        if ($fh) fclose($fh);
        if ($signature !== '%PDF-') $errors[] = 'The uploaded file does not have a valid PDF signature.';
    }

    $hash = empty($errors) ? hash_file('sha256', $tmp) : false;
    if (empty($errors) && (!is_string($hash) || !preg_match('/^[a-f0-9]{64}$/', $hash))) {
        $errors[] = 'Could not create the PDF fingerprint.';
    }

    return ['ok' => empty($errors), 'errors' => $errors, 'hash' => is_string($hash) ? $hash : null];
}

function rv_store_submission_pdf(array $file, int $studentId, int $submissionId = 0): ?string
{
    $dir = dirname(__DIR__) . '/uploads/submissions';
    if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) return null;

    $name = 'submission_' . $studentId . '_' . ($submissionId > 0 ? $submissionId . '_' : '') . bin2hex(random_bytes(10)) . '.pdf';
    $absolute = $dir . '/' . $name;
    if (!move_uploaded_file((string)$file['tmp_name'], $absolute)) return null;
    return 'uploads/submissions/' . $name;
}

function rv_submission_counts(mysqli $conn, int $userId, string $role): array
{
    $out = ['pending' => 0, 'revision_required' => 0];
    if (!rv_ensure_submission_schema($conn)) return $out;

    if ($role === 'admin') {
        $row = $conn->query("SELECT COUNT(*) AS c FROM research_submissions WHERE status = 'pending'")->fetch_assoc();
        $out['pending'] = (int)($row['c'] ?? 0);
    } else {
        $stmt = $conn->prepare("SELECT COUNT(*) AS c FROM research_submissions WHERE student_id = ? AND status = 'revision_required'");
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        $out['revision_required'] = (int)($row['c'] ?? 0);
    }
    return $out;
}
