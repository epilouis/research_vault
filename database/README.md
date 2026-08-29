# ResearchVault database migrations

Application PHP is read-only with respect to schema structure. Run migrations
through phpMyAdmin or the MySQL command line during a controlled deployment.

## Before running anything

1. Back up the live database.
2. Inspect which tables, columns, and indexes already exist.
3. Run only the migrations needed by that installation, in numeric order.
4. Test the site on localhost or staging before production.

Migrations `007`, `008`, `009`, and `010` contain conditional checks for partially
migrated databases. The `CREATE TABLE IF NOT EXISTS` migrations are repeatable,
but they do not reconcile a table whose existing columns have a different type.

Migration `010` preserves and temporarily removes inbound foreign keys, then
restores `AUTO_INCREMENT` when an older or manually edited
`researches.id` column lost it. It preserves the existing numeric column type
and does not renumber research rows.

Do not execute all ten files blindly on a live database.
