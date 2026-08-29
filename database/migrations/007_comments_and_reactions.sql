-- ResearchVault Phase 1: soft deletion and comment reactions.
-- Each ALTER is conditional so this tolerates partially migrated databases.

SET @rv_has_deleted_at := (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'comments' AND column_name = 'deleted_at'
);
SET @rv_sql := IF(@rv_has_deleted_at = 0,
    'ALTER TABLE comments ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL',
    'SELECT ''comments.deleted_at already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;

SET @rv_has_is_deleted := (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'comments' AND column_name = 'is_deleted'
);
SET @rv_sql := IF(@rv_has_is_deleted = 0,
    'ALTER TABLE comments ADD COLUMN is_deleted BOOLEAN NOT NULL DEFAULT FALSE',
    'SELECT ''comments.is_deleted already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;

CREATE TABLE IF NOT EXISTS comment_reactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    comment_id INT NOT NULL,
    reaction_type ENUM('like', 'dislike') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_comment_reaction (user_id, comment_id),
    INDEX idx_comment_reactions_comment (comment_id),
    INDEX idx_comment_reactions_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
