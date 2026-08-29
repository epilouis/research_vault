# ResearchVault production deployment checklist

This package is prepared for a normal PHP/MySQL hosting provider (Apache/LiteSpeed/cPanel-style hosting). It intentionally excludes the real `includes/private_config.php`, development routers/debug scripts, source `node_modules`, migration utilities exposed as web pages, and runtime schema creation.

## 1. Hosting requirements

Use PHP 8.2+ with these extensions enabled:

- mysqli
- mbstring
- openssl
- fileinfo
- curl (recommended for AI; `allow_url_fopen` can be a fallback)

Use MySQL 8+ or a reasonably current MariaDB release. Enable HTTPS/SSL from the hosting-provider panel before public launch.

For the current 10 MB PDF limit, set `upload_max_filesize` to at least 10M and `post_max_size` above that (for example 16M). A `memory_limit` of 128M+ is a sensible minimum for PDF/AI-related requests.

## 2. Database

Recommended path: export the latest working local ResearchVault database and import it into the provider database.

After import, select the live database in phpMyAdmin and run:

`database/PRODUCTION_SCHEMA_CHECK.sql`

It is read-only. If anything is missing, run the matching file from `database/migrations/`, then rerun the check.

## 3. Production private config

Copy:

`includes/private_config.example.php`

to:

`includes/private_config.php`

Then fill in the live DB/SMTP/AI values. Keep:

`'environment' => 'production'`

This explicitly prevents the XAMPP/private-IP rate-limit bypass from activating on a hosting provider that uses private internal proxy addresses.

Generate a fresh verification secret, for example locally:

`php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"`

Never reuse or publish passwords/API tokens, and never commit `private_config.php` to Git.

## 4. Upload files

Upload/extract the contents into your web document root (`public_html`, `htdocs`, or the provider's equivalent). Keep `.htaccess` in the project root.

The full production ZIP includes the current `uploads/` directory. If your live server already has user/research uploads, back it up before replacing anything.

## 5. Writable directories

PHP must be able to write to:

- `uploads/`
- `uploads/researches/`
- `uploads/submissions/`
- `uploads/award_winners/`
- `logs/`

Start with provider-default permissions (commonly directories 755 and files 644). Do not use 777 unless the provider specifically requires it.

## 6. SMTP and AI

Test both signup verification and forgot-password email after deployment. Local SMTP success does not prove the provider allows outbound SMTP.

If the host blocks port 587, use the SMTP host/port recommended by the provider or an approved mail service.

AI requires the Hugging Face token configured in `private_config.php` plus outbound HTTPS/cURL access.

## 7. Security checks after upload

Verify these URLs are denied (403/404) from a browser:

- `/includes/private_config.php`
- `/database/`
- `/logs/`
- `/.gitignore`

Do not enable directory listing. Keep HTTPS enabled for the live domain. The application automatically sets secure session cookies when PHP sees HTTPS.

## 8. Required smoke test before announcing the site

Run at least one real test of each:

- login -> animated transition -> dashboard
- logout as a user with feedback
- logout as a user without feedback -> feedback panel -> submit/skip
- new student signup -> registration code -> email OTP -> verified login
- forgot password -> OTP -> new password -> login
- research search/filter/open protected viewer
- research upload and duplicate-PDF rejection
- student submission -> admin review
- comment/rating/report moderation
- edit profile/profile-picture upload
- generate registration code
- About master-scroll on desktop/mobile
- dark/light mode across panels
- feedback analytics, including Most Helpful sorting
- AI search/Ask ResearchVault (if enabled)

## 9. After launch

Delete the ZIP file from the web server after extraction. Keep database backups outside `public_html`. Monitor the hosting error log and `logs/auth_errors.log` for the first live tests.
