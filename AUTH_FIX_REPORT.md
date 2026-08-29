# Research Vault Authentication Flow Repair Report

## Scope

This repair covers student registration, email verification, forgot-password OTP verification, password reset, and the shared rate-limit/local-development helpers.

## Root causes found

1. **Two signup verification systems were active at the same time.**
   - `signup.php` contained a legacy `otp_verifications` flow and a newer `email_verification_codes` / `verify-email.php` flow.
   - The legacy path could create an account and still leave `verified = 0`, allowing the user to fall into a second verification flow.
   - The legacy table was not backed by a current shipped migration.

2. **Signup transaction ordering could leave a partial account.**
   - The direct signup path committed the user and registration-code usage before the new verification code was safely established.
   - If verification-code setup then failed, the UI could report registration failure even though a user row had already been committed.

3. **The direct signup path assumed a fixed `users` schema and role representation.**
   - It hard-coded optional columns such as `middle_name`, `profile_pic`, and `terms_agreed_at`.
   - Older compatibility code guessed `s`, `stu`, or `student` based mostly on column width/type instead of validating the actual ENUM members or existing values.

4. **Database errors were masked by a generic registration message.**
   - Several `prepare()`, `bind_param()`, and `execute()` calls were not checked consistently.
   - The repaired flow records sanitized server-side details and, only on local development, displays a sanitized stage-specific diagnostic.

5. **Local rate-limit bypass was incomplete.**
   - A one-hour session signup limiter still ran independently of the database limiter.
   - Password-reset OTP verification still had a session attempt lockout.
   - Email-verification attempt and resend cooldown logic could still throttle local development.

6. **The shared rate-limit helper performed schema mutation during normal requests.**
   - `security_rate_limits` was created automatically if missing.
   - Normal auth requests are now read-only with respect to schema; production requires the migration to be applied manually.

7. **The email-verification migration could conflict with an existing `users.id` signedness/type.**
   - Migration 011 previously hard-coded the FK column type.
   - The migration now derives the exact `users.id` column type from `INFORMATION_SCHEMA` before creating the verification table.

8. **The supplied Aug 29, 2026 database dump exposed the concrete signup blocker.**
   - `users.id` is `INT UNSIGNED NOT NULL` and PRIMARY KEY, but it is not AUTO_INCREMENT.
   - A normal registration INSERT does not supply `id`, so MySQL can reject it with `Field 'id' doesn't have a default value`.
   - The same dump confirms `role VARCHAR(20) NOT NULL DEFAULT 'student'`, all expected name/auth columns, UNIQUE email/LRN indexes, and an existing `security_rate_limits` table.
   - The dump does not contain `email_verification_codes` or `password_reset_otps`, so those migrations are genuinely required rather than speculative.

## Authoritative signup flow after repair

1. CSRF validation.
2. Form/input validation.
3. Production rate-limit checks; local/private XAMPP bypasses them.
4. Read-only schema validation for `users`, `registration_codes`, and `email_verification_codes`.
5. Resolve a valid student role from the actual role-column metadata.
6. Begin one registration transaction.
7. Lock and validate the registration code.
8. Check duplicate email or LRN.
9. Insert exactly one unverified user (`verified = 0`).
10. Create exactly one email-verification OTP inside the same transaction, without opening a nested transaction.
11. Consume one registration-code use.
12. Commit.
13. Store pending verification state in the session.
14. Send the verification email after commit.
15. The verification API atomically marks the OTP used and changes `users.verified` to `1` only after a correct OTP.

The legacy `otp_verifications` signup path was removed from `signup.php`.

## `users` schema behavior

Required columns checked at runtime:

- `id` (must be AUTO_INCREMENT)
- `first_name`
- `last_name`
- `email`
- `lrn`
- `password_hash`
- `role`
- `verified`

Optional columns used only when present:

- `middle_name`
- `profile_pic`
- `terms_agreed_at`

The code does not silently ignore missing required columns. On local XAMPP it reports a sanitized, exact schema stage/error; production receives a generic error while the detailed sanitized error is written to the PHP error log.

### Role resolution

- ENUM: actual declared ENUM values are parsed and only an actual student-like member is selected.
- CHAR/VARCHAR: existing stored role values and the column default are considered first; otherwise a compatible student representation that fits the declared width is chosen.
- Unsupported or ambiguous required role schemas fail explicitly instead of inserting an invalid value.

## Duplicate-account protection

Signup checks both email and LRN before insertion while inside the registration transaction. Duplicate-key error 1062 is also handled as a duplicate-account failure.

For strongest concurrency protection, `users.email` and `users.lrn` should have UNIQUE indexes. Inspect the current indexes before adding any new index; do not blindly add duplicates.

## Local-development detection

Local development is recognized for direct requests using:

- `localhost`
- `127.0.0.1`
- `::1`
- IPv4-mapped loopback
- private IPv4 LAN addresses (10/8, 172.16/12, 192.168/16)
- link-local addresses
- private/loopback `REMOTE_ADDR` for custom XAMPP virtual hosts such as `researchvault.test`

A request is **not** classified as local merely because the PHP backend sees a private address when Cloudflare/proxy forwarding is present. Cloudflare headers and forwarding headers force production classification.

## Rate-limit behavior

### Local/private XAMPP development

All relevant auth throttles are bypassed:

- signup IP limits
- signup email limits
- legacy signup session counters (removed)
- email-verification OTP attempt limits
- email-verification resend limits/cooldown
- forgot-password IP limits
- forgot-password email limits
- forgot-password OTP database limits
- forgot-password OTP session attempt limits
- resend/cooldown restrictions covered by the shared auth helpers

CSRF, password hashing, session security, OTP expiry, and one-time OTP semantics remain enabled.

### Production / Cloudflare / forwarded public traffic

Reasonable database-backed rate limits remain enabled. The rate-limit table must exist; production does not auto-create it during an auth request.

## Database requirements

Apply migrations manually through phpMyAdmin or the MySQL CLI. Normal requests do not create/alter tables.

1. `database/migrations/014_users_id_auto_increment.sql`
   - Required for signup against the supplied database dump.

2. `database/migrations/001_security_rate_limits.sql`
   - Required for production database-backed rate limits.
   - Already present in the supplied Aug 29, 2026 dump.

3. `database/migrations/011_email_verification_codes.sql`
   - Required for signup/email verification in all environments.
   - Updated to match the actual `users.id` column type for the foreign key.

4. `database/migrations/013_password_reset_otps.sql`
   - Required for production forgot-password OTP storage.
   - Local development can use the protected session-backed OTP path, but production should use this table.

See `database/AUTH_FLOW_REQUIREMENTS.md` for read-only schema inspection SQL.

## Files changed

- `signup.php`
- `includes/security.php`
- `includes/registration.php` **(new)**
- `includes/email_verification.php`
- `includes/password_reset.php`
- `api/verification/verify.php`
- `api/verification/resend.php`
- `forgot_password.php`
- `verify_otp.php`
- `reset_password.php`
- `verify-email.php`
- `assets/js/email-verification.js`
- `database/migrations/011_email_verification_codes.sql`
- `database/migrations/014_users_id_auto_increment.sql` **(new; required by supplied DB dump)**
- `database/AUTH_CURRENT_DB_PATCH.sql` **(new; combined patch for supplied DB dump)**
- `database/AUTH_FLOW_REQUIREMENTS.md` **(new)**
- `DEPLOYMENT_README.txt`

## Validation performed

- PHP lint: **167 PHP files passed**.
- `assets/js/email-verification.js`: Node syntax check passed.
- Shared local-development detector: **11/11 representative cases passed**, including Cloudflare/forwarded private-backend cases being classified as production.
- Static literal `bind_param()` arity audit: **26 checked calls passed**.
- Dynamic registration binding additionally checks type-string/value-count equality at runtime.
- Registration role/ENUM pure helper tests passed.
- Auth static invariants passed:
  - no legacy `otp_verifications` references remain in signup;
  - no one-hour signup session limiter remains;
  - no normal auth request file contains `CREATE TABLE` or `ALTER TABLE`.

## Database-runtime verification limitation

A phpMyAdmin dump generated Aug 29, 2026 was subsequently supplied and inspected. That dump proves the concrete schema mismatch described above (`users.id` lacks AUTO_INCREMENT and the two new OTP tables are absent). This execution environment still does not run the user's actual XAMPP MySQL service, so a real INSERT/OTP/reset mutation against the live database cannot be claimed here.

The repaired code performs read-only schema inspection against XAMPP during requests. After the manual migration is applied, localhost will still surface sanitized stage-specific database diagnostics if the live database has drifted beyond the supplied dump.

## Remaining manual setup / end-to-end check

1. Back up the current project folder and database.
2. Keep the existing private `includes/private_config.php`; do not publish it.
3. For the supplied database dump, run `database/AUTH_CURRENT_DB_PATCH.sql` once (or migrations 014, 011, and 013 individually). Migration 001 is already represented by the existing `security_rate_limits` table.
4. On XAMPP, test one fresh registration with an unused registration code:
   - account is inserted once;
   - account starts with `verified = 0`;
   - one verification email/OTP is issued;
   - successful OTP changes `verified` to `1`;
   - resending/incorrect OTP attempts do not rate-limit localhost.
5. Test forgot password on localhost:
   - request OTP repeatedly without lockout;
   - enter wrong OTP repeatedly without local rate-limit lockout;
   - use the correct OTP once;
   - reset password and log in with the new password.
6. Repeat a minimal production/tunnel check and confirm rate limits remain active.

If a live schema problem remains, use the exact localhost diagnostic plus the PHP error-log entry; it should now identify the failing stage/table/column without exposing credentials, passwords, secrets, or OTP/token values.
