-- ResearchVault feedback helpful-vote storage.
-- Safe for the Aug 29, 2026 database where the table exists but id may not AUTO_INCREMENT.

CREATE TABLE IF NOT EXISTS review_helpful_votes (
    id INT NOT NULL AUTO_INCREMENT,
    review_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY unique_vote (review_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

SET @rv_vote_id_auto := (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_schema = DATABASE()
      AND table_name = 'review_helpful_votes'
      AND column_name = 'id'
      AND LOWER(extra) LIKE '%auto_increment%'
);
SET @rv_sql := IF(@rv_vote_id_auto = 0,
    'ALTER TABLE review_helpful_votes MODIFY id INT NOT NULL AUTO_INCREMENT',
    'SELECT ''review_helpful_votes.id already AUTO_INCREMENT'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;

SET @rv_vote_unique := (
    SELECT COUNT(*) FROM information_schema.statistics
    WHERE table_schema = DATABASE()
      AND table_name = 'review_helpful_votes'
      AND index_name = 'unique_vote'
);
SET @rv_sql := IF(@rv_vote_unique = 0,
    'ALTER TABLE review_helpful_votes ADD UNIQUE KEY unique_vote (review_id, user_id)',
    'SELECT ''review_helpful_votes.unique_vote already exists'''
);
PREPARE rv_stmt FROM @rv_sql; EXECUTE rv_stmt; DEALLOCATE PREPARE rv_stmt;
