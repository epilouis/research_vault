-- ResearchVault Phase 1: SHA-256 duplicate PDF protection.
-- Safe on databases where the column or unique index already exists.

SET @rv_has_file_hash := (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'researches' AND column_name = 'file_hash'
);
SET @rv_sql := IF(@rv_has_file_hash = 0,
    'ALTER TABLE researches ADD COLUMN file_hash CHAR(64) NULL AFTER pdf_path',
    'SELECT ''researches.file_hash already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;

SET @rv_has_hash_index := (
    SELECT COUNT(*) FROM information_schema.statistics
    WHERE table_schema = DATABASE() AND table_name = 'researches' AND index_name = 'uq_researches_file_hash'
);
SET @rv_sql := IF(@rv_has_hash_index = 0,
    'ALTER TABLE researches ADD UNIQUE KEY uq_researches_file_hash (file_hash)',
    'SELECT ''uq_researches_file_hash already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;
