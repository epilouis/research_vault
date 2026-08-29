<?php
/**
 * Read-only database schema checks.
 *
 * Application requests must never create or alter database objects. Deploy
 * migrations from database/migrations before enabling the related feature.
 */

function rv_schema_quote_identifier(string $identifier): string
{
    if (preg_match('/^[A-Za-z0-9_]+$/D', $identifier) !== 1) {
        throw new InvalidArgumentException('Invalid database identifier.');
    }
    return '`' . $identifier . '`';
}

function rv_schema_cache_key(mysqli $conn, string ...$parts): string
{
    return spl_object_hash($conn) . ':' . strtolower(implode('.', $parts));
}

function rv_schema_table_exists(mysqli $conn, string $table): bool
{
    static $cache = [];
    $key = rv_schema_cache_key($conn, $table);
    if (array_key_exists($key, $cache)) {
        return $cache[$key];
    }

    try {
        $escaped = $conn->real_escape_string($table);
        $result = $conn->query("SHOW TABLES LIKE '{$escaped}'");
        $exists = $result && $result->num_rows > 0;
        if ($result) $result->free();
        return $cache[$key] = $exists;
    } catch (Throwable $e) {
        error_log('ResearchVault schema table check failed: ' . $e->getMessage());
        return $cache[$key] = false;
    }
}

function rv_schema_column_metadata(mysqli $conn, string $table, string $column): ?array
{
    static $cache = [];
    $key = rv_schema_cache_key($conn, $table, $column);
    if (array_key_exists($key, $cache)) {
        return $cache[$key];
    }

    try {
        $quotedTable = rv_schema_quote_identifier($table);
        $result = $conn->query("SHOW COLUMNS FROM {$quotedTable}");
        while ($result && ($row = $result->fetch_assoc())) {
            if (strcasecmp((string)($row['Field'] ?? ''), $column) === 0) {
                $result->free();
                return $cache[$key] = $row;
            }
        }
        if ($result) $result->free();
        return $cache[$key] = null;
    } catch (Throwable $e) {
        error_log('ResearchVault schema column check failed: ' . $e->getMessage());
        return $cache[$key] = null;
    }
}

function rv_schema_column_exists(mysqli $conn, string $table, string $column): bool
{
    return rv_schema_column_metadata($conn, $table, $column) !== null;
}

function rv_schema_index_exists(mysqli $conn, string $table, string $index): bool
{
    static $cache = [];
    $key = rv_schema_cache_key($conn, $table, $index);
    if (array_key_exists($key, $cache)) {
        return $cache[$key];
    }

    try {
        $quotedTable = rv_schema_quote_identifier($table);
        $result = $conn->query("SHOW INDEX FROM {$quotedTable}");
        while ($result && ($row = $result->fetch_assoc())) {
            if (strcasecmp((string)($row['Key_name'] ?? ''), $index) === 0) {
                $result->free();
                return $cache[$key] = true;
            }
        }
        if ($result) $result->free();
        return $cache[$key] = false;
    } catch (Throwable $e) {
        error_log('ResearchVault schema index check failed: ' . $e->getMessage());
        return $cache[$key] = false;
    }
}

function rv_schema_column_is_auto_increment(mysqli $conn, string $table, string $column): bool
{
    $row = rv_schema_column_metadata($conn, $table, $column);
    return $row !== null
        && stripos((string)($row['Extra'] ?? ''), 'auto_increment') !== false;
}

function rv_schema_tables_exist(mysqli $conn, array $tables): bool
{
    foreach ($tables as $table) {
        if (!rv_schema_table_exists($conn, (string)$table)) {
            return false;
        }
    }
    return true;
}

function rv_schema_report_missing(string $feature, string $migration): void
{
    error_log("ResearchVault: {$feature} schema unavailable; run {$migration} during deployment.");
}
