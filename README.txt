ResearchVault — Production Release

This is the production deployment build.

Start here:
1. Read PRODUCTION_DEPLOYMENT.md.
2. Import your latest working local database into the hosting provider.
3. Run database/PRODUCTION_SCHEMA_CHECK.sql in phpMyAdmin.
4. Copy includes/private_config.example.php to includes/private_config.php and fill in LIVE credentials.
5. Keep app.environment set to production.
6. Enable HTTPS and run the smoke-test checklist before announcing the site.

Important:
- The real private_config.php is intentionally NOT included.
- Development/debug/migration web utilities and node_modules are intentionally NOT included.
- Normal PHP requests do not CREATE or ALTER database tables.
- The full package includes the current uploads folder; back up any existing server uploads before replacing it.
