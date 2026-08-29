# ResearchVault production release report

## Release status

This build is code-hardened for deployment to a PHP/MySQL hosting provider. A final real-server smoke test is still required because this environment cannot connect to your hosting provider's MySQL/SMTP/HTTPS stack.

## Production changes in this release

- Removed real `includes/private_config.php` from the deploy artifact.
- Added explicit `app.environment = production` support so a hosting provider's private internal IP cannot activate XAMPP rate-limit bypasses.
- Removed runtime `CREATE TABLE` / `ALTER TABLE` behavior from normal PHP requests.
- Converted AI, comment reports, protected-view logs, student submissions, duplicate protection, and admin social links to read-only schema readiness checks.
- Replaced the unsafe users-ID migration with a foreign-key-preserving migration 014.
- Added migration 015 for `review_helpful_votes` and removed the nonexistent `website_reviews.helpful_count` dependency.
- Added `database/PRODUCTION_SCHEMA_CHECK.sql` (read only).
- Added deny-all `.htaccess` files inside `includes/`, `database/`, and `logs/`, so those folders remain HTTP-blocked even if `mod_rewrite` is unavailable.
- Removed development/debug/migration web utilities, XAMPP router, frontend source/node_modules, build tools, and unused PHPMailer OAuth helper/docs.
- Restored `uploads/default.png` using the ResearchVault logo so accounts with the default avatar cannot render broken images.
- Preserved current research/profile/award uploads in the full package.

## Validation performed

- PHP syntax lint: 120 / 120 PHP files passed.
- JavaScript syntax: 16 / 16 project JS files passed.
- Runtime schema-changing SQL in PHP code: 0 matches.
- Literal `bind_param()` arity checks: 241 checked, 0 mismatches.
- Secret-pattern scan: 0 detected API/private-key patterns in deployable source.
- `private_config.php`: excluded.
- `node_modules`, dev router, debug tools, migration web pages: excluded.
- Login transition static flow check: passed.
- Logout-feedback lookup/static flow check: passed.
- Old logout view/download/time feedback thresholds: absent.
- Environment behavior:
  - explicit production + loopback origin => production limits remain enabled.
  - direct localhost/loopback in auto mode => local development bypass works.
  - direct LAN in auto mode => local development bypass works.
  - forwarded/private proxy request => treated as production.
  - Cloudflare-marked request => treated as production.
- Apache/LiteSpeed-style access-control test:
  - public logo asset => HTTP 200.
  - `/database/README.md` => HTTP 403.
  - `/README.txt` => HTTP 403.
  - `/includes/private_config.example.php` => HTTP 403.
  - `/logs/.gitkeep` => HTTP 403.

## Not possible to verify here

The following require your actual hosting provider and must be smoke-tested after upload:

- live MySQL connection and imported data
- migration execution against the live DB
- SMTP outbound connectivity/deliverability
- real HTTPS/session-cookie behavior
- provider file ownership/write permissions
- provider upload/post size limits
- outbound Hugging Face API connectivity
- protected PDF streaming under the provider's web server

Use `PRODUCTION_DEPLOYMENT.md` as the launch checklist.
