# ResearchVault authentication schema requirements

Normal signup/password-recovery requests perform **read-only schema checks**. They do not create or alter tables.

## Required database migrations

Run these manually in phpMyAdmin for the same database configured in `includes/private_config.php`. The Aug 29, 2026 database dump was inspected directly and confirms that `users.id` is currently **not AUTO_INCREMENT**, while `email_verification_codes` and `password_reset_otps` are absent.

For that exact dump, back up the database and apply the required migrations below. Migration 014 now preserves inbound foreign keys while repairing `users.id`, avoiding MySQL error #1833.

1. `database/migrations/014_users_id_auto_increment.sql`
   - **Required for signup in the current database.**
   - The dump defines `users.id` as `INT UNSIGNED NOT NULL` + PRIMARY KEY but does not give it `AUTO_INCREMENT`; a normal INSERT that omits `id` therefore fails.
2. `database/migrations/001_security_rate_limits.sql`
   - Required for production signup/login/password-reset throttling.
   - **Already present in the Aug 29, 2026 dump**, so the current database does not need to recreate it.
   - Direct localhost/private XAMPP bypasses this table by design.
3. `database/migrations/011_email_verification_codes.sql`
   - Required for signup email verification in both development and production.
   - The migration derives `email_verification_codes.user_id` from the actual `users.id` type.
4. `database/migrations/013_password_reset_otps.sql`
   - Required for production password recovery.
   - Local/private XAMPP recovery stores the temporary OTP hash in the session so development does not depend on this table.

## users table

Registration inspects `SHOW COLUMNS FROM users` at runtime.

Required columns:

- `id` (must be AUTO_INCREMENT)
- `first_name`
- `last_name`
- `email`
- `lrn`
- `password_hash`
- `role`
- `verified`

Optional columns handled safely when absent:

- `middle_name`
- `profile_pic`
- `terms_agreed_at`

The student role is resolved from the actual `role` metadata. ENUM declarations are parsed and a declared student-like value is selected. CHAR/VARCHAR roles prefer an existing student-like value/default and otherwise choose a value that fits the declared length.

To inspect the live XAMPP schema manually:

```sql
SHOW COLUMNS FROM users;
SHOW COLUMNS FROM registration_codes;
SHOW COLUMNS FROM email_verification_codes;
SHOW COLUMNS FROM password_reset_otps;
SHOW INDEX FROM users;
```

## Duplicate identities

The application checks both email and LRN while the registration transaction is active and handles MySQL duplicate-key error 1062. For strongest concurrent protection, the live database should also have UNIQUE indexes on both `users.email` and `users.lrn`. Verify with `SHOW INDEX FROM users` before adding any new indexes; do not add a second duplicate index blindly.
