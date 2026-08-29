RESEARCH VAULT - AUTH AND TUNNEL DEPLOYMENT
===========================================

1. Keep your existing includes/private_config.php on your laptop/server.
   It is intentionally not included in shareable ZIP files.

2. Back up the database, then import only:
   database/migrations/013_password_reset_otps.sql

   This creates the table required by Forgot Password. Do not rerun old
   migrations 009 or 010 when those schema fixes are already present.

3. For Apache/XAMPP, start Apache and MySQL normally. The root .htaccess
   protects server-only and development files.

4. For a Cloudflare Quick Tunnel using PHP's built-in server, open PowerShell
   in this project folder and run:

   & "C:\xampp\php\php.exe" -S 127.0.0.1:8080 router.php

   In a second PowerShell window, run cloudflared against:

   http://127.0.0.1:8080

5. Test in this order:
   - Sign in with email.
   - Sign out, then sign in with LRN.
   - Request a password-reset OTP.
   - Enter one incorrect OTP and confirm the attempt count decreases.
   - Enter the correct OTP and set a password containing letters and numbers.
   - Confirm the OTP cannot be reused.


AUTH FLOW REQUIREMENTS (2026-08)
--------------------------------
Normal authentication requests no longer CREATE or ALTER database tables.
Before production use, import the auth schema changes through phpMyAdmin.
For the Aug 29, 2026 database dump supplied with this repair, the easiest option is:
  database/AUTH_CURRENT_DB_PATCH.sql

Equivalent individual migrations are:
  database/migrations/014_users_id_auto_increment.sql
  database/migrations/011_email_verification_codes.sql
  database/migrations/013_password_reset_otps.sql

The supplied dump already contains security_rate_limits, so migration 001 is not needed for that exact database. Use migration 001 only on installations where security_rate_limits is absent.

See database/AUTH_FLOW_REQUIREMENTS.md for required users columns and schema checks.
Direct localhost/private-LAN XAMPP requests bypass signup/password-reset/OTP/resend
rate limits. Cloudflare/reverse-proxy requests remain production-limited even when
REMOTE_ADDR at the PHP origin is private.
