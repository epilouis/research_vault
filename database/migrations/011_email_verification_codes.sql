-- ResearchVault email verification OTP storage.
-- This migration dynamically matches users.id signedness/width so the foreign
-- key works with existing XAMPP databases whose users.id may differ.
-- Run manually through phpMyAdmin; normal web requests never create this table.

SET @rv_user_id_type := (
    SELECT COLUMN_TYPE
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'users'
      AND COLUMN_NAME = 'id'
    LIMIT 1
);

SET @rv_user_id_type := COALESCE(@rv_user_id_type, 'INT UNSIGNED');

SET @rv_email_verification_sql := CONCAT(
'CREATE TABLE IF NOT EXISTS email_verification_codes (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id ', @rv_user_id_type, ' NOT NULL,
    code_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
    used_at DATETIME NULL,
    last_sent_at DATETIME NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_email_verification_user_active (user_id, used_at, expires_at),
    KEY idx_email_verification_sent (user_id, last_sent_at),
    CONSTRAINT fk_email_verification_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
);

PREPARE rv_email_verification_stmt FROM @rv_email_verification_sql;
EXECUTE rv_email_verification_stmt;
DEALLOCATE PREPARE rv_email_verification_stmt;

SET @rv_user_id_type := NULL;
SET @rv_email_verification_sql := NULL;
