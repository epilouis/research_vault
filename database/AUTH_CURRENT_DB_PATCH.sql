-- ResearchVault authentication database patch
-- Tailored to the phpMyAdmin dump generated Aug 29, 2026.
-- Run manually in phpMyAdmin against the `research_vault` database.
-- Back up the database first.
--
-- This script intentionally does NOT drop the legacy `otp_verifications`
-- or `password_resets` tables. The repaired PHP auth flow no longer uses them.

-- 1) Fix the concrete signup blocker in the current users table.
ALTER TABLE `users`
    MODIFY `id` INT UNSIGNED NOT NULL AUTO_INCREMENT;

-- 2) Authoritative signup/email-verification OTP table.
CREATE TABLE IF NOT EXISTS `email_verification_codes` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `user_id` INT UNSIGNED NOT NULL,
    `code_hash` CHAR(64) NOT NULL,
    `expires_at` DATETIME NOT NULL,
    `attempts` TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `used_at` DATETIME NULL,
    `last_sent_at` DATETIME NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_email_verification_user_active` (`user_id`, `used_at`, `expires_at`),
    KEY `idx_email_verification_sent` (`user_id`, `last_sent_at`),
    CONSTRAINT `fk_email_verification_user`
        FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3) Production password-recovery OTP table.
-- Local/private XAMPP uses the protected session-backed OTP path and does not
-- require this table during local development, but production does.
CREATE TABLE IF NOT EXISTS `password_reset_otps` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(254) NOT NULL,
    `otp_hash` VARCHAR(255) NOT NULL,
    `expires_at` DATETIME NOT NULL,
    `used_at` DATETIME NULL DEFAULT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    INDEX `idx_password_reset_email` (`email`(160), `used_at`, `expires_at`),
    INDEX `idx_password_reset_expiry` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4) Read-only verification queries to run after import.
SHOW COLUMNS FROM `users`;
SHOW COLUMNS FROM `email_verification_codes`;
SHOW COLUMNS FROM `password_reset_otps`;
SHOW INDEX FROM `users`;
