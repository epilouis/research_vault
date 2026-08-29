-- ResearchVault Phase 1: nested comment replies.
-- Safe on databases where the column or index was already added manually.

SET @rv_has_parent_id := (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'comments' AND column_name = 'parent_id'
);
SET @rv_sql := IF(@rv_has_parent_id = 0,
    'ALTER TABLE comments ADD COLUMN parent_id INT DEFAULT NULL',
    'SELECT ''comments.parent_id already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;

SET @rv_has_parent_index := (
    SELECT COUNT(*) FROM information_schema.statistics
    WHERE table_schema = DATABASE() AND table_name = 'comments' AND index_name = 'idx_comments_parent'
);
SET @rv_sql := IF(@rv_has_parent_index = 0,
    'CREATE INDEX idx_comments_parent ON comments(parent_id)',
    'SELECT ''idx_comments_parent already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;
