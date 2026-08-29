<?php
/**
 * Research PDF duplicate protection.
 *
 * Uses a SHA-256 fingerprint of the PDF bytes. Renaming an identical file does
 * not change the fingerprint, so exact duplicate PDFs are rejected.
 */

function rv_ensure_research_hash_schema(mysqli $conn): bool
{
    static $ready = null;
    if ($ready !== null) {
        return $ready;
    }

    try {
        $column = $conn->query("SHOW COLUMNS FROM researches LIKE 'file_hash'");
        if (!$column || $column->num_rows === 0) {
            $conn->query("ALTER TABLE researches ADD COLUMN file_hash CHAR(64) NULL AFTER pdf_path");
        }

        $index = $conn->query("SHOW INDEX FROM researches WHERE Key_name = 'uq_researches_file_hash'");
        if (!$index || $index->num_rows === 0) {
            $conn->query("ALTER TABLE researches ADD UNIQUE KEY uq_researches_file_hash (file_hash)");
        }

        $ready = true;
    } catch (Throwable $e) {
        error_log('ResearchVault duplicate-protection schema error: ' . $e->getMessage());
        $ready = false;
    }

    return $ready;
}

function rv_pdf_sha256(string $path): ?string
{
    if ($path === '' || !is_file($path) || !is_readable($path)) {
        return null;
    }

    $hash = hash_file('sha256', $path);
    return is_string($hash) && preg_match('/^[a-f0-9]{64}$/', $hash) ? $hash : null;
}

function rv_research_file_absolute_path(string $storedPath): ?string
{
    $root = realpath(dirname(__DIR__));
    $researchDir = realpath(dirname(__DIR__) . '/uploads/researches');
    if ($root === false || $researchDir === false) {
        return null;
    }

    $candidate = realpath($root . '/' . ltrim($storedPath, '/\\'));
    if ($candidate === false || !is_file($candidate)) {
        return null;
    }

    $researchPrefix = rtrim($researchDir, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
    if (strncmp($candidate, $researchPrefix, strlen($researchPrefix)) !== 0) {
        return null;
    }

    return $candidate;
}

/**
 * Populate hashes for older research rows that existed before file_hash was added.
 * Exact duplicates already present in the old database are left with one canonical
 * hashed row; the UNIQUE index intentionally prevents storing the same hash twice.
 */
function rv_backfill_missing_research_hashes(mysqli $conn): void
{
    if (!rv_ensure_research_hash_schema($conn)) {
        return;
    }

    $result = $conn->query("SELECT id, pdf_path FROM researches WHERE file_hash IS NULL OR file_hash = ''");
    if (!$result) {
        return;
    }

    $update = $conn->prepare("UPDATE researches SET file_hash = ? WHERE id = ? AND (file_hash IS NULL OR file_hash = '')");

    while ($row = $result->fetch_assoc()) {
        $path = rv_research_file_absolute_path((string)$row['pdf_path']);
        if ($path === null) {
            continue;
        }

        $hash = rv_pdf_sha256($path);
        if ($hash === null) {
            continue;
        }

        $id = (int)$row['id'];
        try {
            $update->bind_param('si', $hash, $id);
            $update->execute();
        } catch (mysqli_sql_exception $e) {
            // 1062 means another existing research already has the same PDF hash.
            // Leave this legacy duplicate unhashed; future uploads will still match
            // the canonical hashed row.
            if ((int)$e->getCode() !== 1062) {
                error_log('ResearchVault hash backfill failed for research ' . $id . ': ' . $e->getMessage());
            }
        }
    }

    $update->close();
}

function rv_find_duplicate_research(mysqli $conn, string $hash): ?array
{
    if (!preg_match('/^[a-f0-9]{64}$/', $hash)) {
        return null;
    }

    $stmt = $conn->prepare("SELECT id, title, doi FROM researches WHERE file_hash = ? LIMIT 1");
    $stmt->bind_param('s', $hash);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    return $row ?: null;
}

function rv_duplicate_research_message(array $duplicate): string
{
    $title = trim((string)($duplicate['title'] ?? 'Existing research'));
    $doi = trim((string)($duplicate['doi'] ?? ''));

    $message = 'Duplicate PDF detected. This exact file is already uploaded as "' . $title . '"';
    if ($doi !== '') {
        $message .= ' (DOI: ' . $doi . ')';
    }

    return $message . '.';
}
