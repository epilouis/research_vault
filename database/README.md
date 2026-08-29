# ResearchVault database deployment

Application requests are read-only with respect to schema structure. The PHP app no longer creates or alters tables during normal web requests.

## Recommended live-server workflow

1. Back up the local database.
2. Export the **latest working local database** from phpMyAdmin.
3. Create the live database/database user at the hosting provider.
4. Import the latest local export into the live database.
5. Run `PRODUCTION_SCHEMA_CHECK.sql` against the live database.
6. If the check reports a missing table/column/index, run the matching migration below, then rerun the check.

## Migration map

- `001_security_rate_limits.sql` — production rate limiting
- `002_ai_research.sql` — AI/RAG index tables
- `003_comment_reports.sql` — comment moderation reports
- `004_research_access_logs.sql` — protected viewer audit logs
- `005_student_submissions.sql` — student submission/review workflow
- `006_admin_social_links.sql` — administrator contact/social links
- `007_comments_and_reactions.sql` — comment soft deletion/reactions
- `008_comment_replies.sql` — nested replies
- `009_research_file_hash.sql` — duplicate PDF protection
- `010_researches_id_auto_increment.sql` — repairs `researches.id`
- `011_email_verification_codes.sql` — signup email verification
- `012_registration_codes_id_auto_increment.sql` — repairs registration-code IDs
- `013_password_reset_otps.sql` — password recovery
- `014_users_id_auto_increment.sql` — repairs `users.id` while preserving inbound foreign keys
- `015_feedback_helpful_votes.sql` — ensures helpful-vote IDs/indexing are production-safe

Migrations `010` and `014` temporarily preserve/drop/recreate inbound foreign keys when they must alter the referenced ID column. Run schema migrations only after a database backup and preferably before opening the site to visitors.

Do not give the normal application flow permission to change schema. If your provider supports separate DB users, the application user only needs the normal CRUD permissions required by ResearchVault after migrations are complete.
