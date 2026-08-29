# Email verification Apache fix

## Root cause
The root `.htaccess` used a `<FilesMatch>` expression containing `verify\.php`.
Apache applies `<FilesMatch>` to file basenames in nested directories too, so the rule blocked:

- intended blocked legacy file: `/verify.php`
- unintended real API endpoint: `/api/verification/verify.php`

The browser therefore received an Apache 403 HTML response instead of JSON. The verification JavaScript could not parse that response and showed the generic "We could not verify the code right now" message while leaving the six OTP boxes filled.

## Fix
- Removed `verify\.php` from the broad `<FilesMatch>` rule.
- Added an anchored per-directory rewrite rule: `^verify\.php$`, which blocks only the legacy root file.
- Removed terminal PHP close tags from `includes/db.php` and `includes/mailer.php` to prevent accidental whitespace before JSON/session headers.
- Made the verification client detect non-JSON HTTP responses; direct local development shows the safe HTTP status diagnostic.

## Apache routing regression test
Using Apache with `AllowOverride All` and this `.htaccess`:

- `/verify.php` -> HTTP 403 (expected)
- `/api/verification/verify.php` -> HTTP 200/allowed (expected)

No database schema change is required for this Apache routing fix.
