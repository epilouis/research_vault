-- ResearchVault production schema preflight (READ ONLY)
-- Select the live ResearchVault database in phpMyAdmin, then run this file.
-- It does not CREATE, ALTER, UPDATE, or DELETE anything.

SELECT 'required_tables_present' AS check_name,
       COUNT(*) AS found,
       20 AS expected,
       IF(COUNT(*) = 20, 'PASS', 'MISSING TABLES') AS result
FROM information_schema.tables
WHERE table_schema = DATABASE()
  AND table_name IN (
    'users',
    'registration_codes',
    'researches',
    'ratings',
    'research_awards',
    'comments',
    'comment_reactions',
    'comment_reports',
    'research_access_logs',
    'security_rate_limits',
    'research_ai_index',
    'research_ai_chunks',
    'research_submissions',
    'research_submission_versions',
    'research_submission_events',
    'admin_social_links',
    'email_verification_codes',
    'password_reset_otps',
    'website_reviews',
    'review_helpful_votes'
  );

SELECT required.table_name,
       IF(t.table_name IS NULL, 'MISSING', 'OK') AS status
FROM (
    SELECT 'users' table_name UNION ALL
    SELECT 'registration_codes' UNION ALL
    SELECT 'researches' UNION ALL
    SELECT 'ratings' UNION ALL
    SELECT 'research_awards' UNION ALL
    SELECT 'comments' UNION ALL
    SELECT 'comment_reactions' UNION ALL
    SELECT 'comment_reports' UNION ALL
    SELECT 'research_access_logs' UNION ALL
    SELECT 'security_rate_limits' UNION ALL
    SELECT 'research_ai_index' UNION ALL
    SELECT 'research_ai_chunks' UNION ALL
    SELECT 'research_submissions' UNION ALL
    SELECT 'research_submission_versions' UNION ALL
    SELECT 'research_submission_events' UNION ALL
    SELECT 'admin_social_links' UNION ALL
    SELECT 'email_verification_codes' UNION ALL
    SELECT 'password_reset_otps' UNION ALL
    SELECT 'website_reviews' UNION ALL
    SELECT 'review_helpful_votes'
) required
LEFT JOIN information_schema.tables t
  ON t.table_schema = DATABASE()
 AND t.table_name = required.table_name
ORDER BY required.table_name;

SELECT 'users.id AUTO_INCREMENT' AS check_name,
       IF(LOWER(extra) LIKE '%auto_increment%', 'PASS', 'RUN 014_users_id_auto_increment.sql') AS result,
       column_type,
       extra
FROM information_schema.columns
WHERE table_schema = DATABASE() AND table_name = 'users' AND column_name = 'id';

SELECT 'researches.id AUTO_INCREMENT' AS check_name,
       IF(LOWER(extra) LIKE '%auto_increment%', 'PASS', 'RUN 010_researches_id_auto_increment.sql') AS result,
       column_type,
       extra
FROM information_schema.columns
WHERE table_schema = DATABASE() AND table_name = 'researches' AND column_name = 'id';

SELECT 'registration_codes.id AUTO_INCREMENT' AS check_name,
       IF(LOWER(extra) LIKE '%auto_increment%', 'PASS', 'RUN 012_registration_codes_id_auto_increment.sql') AS result,
       column_type,
       extra
FROM information_schema.columns
WHERE table_schema = DATABASE() AND table_name = 'registration_codes' AND column_name = 'id';

SELECT 'users identity indexes' AS check_name,
       GROUP_CONCAT(DISTINCT CONCAT(index_name, ':', column_name) ORDER BY index_name, seq_in_index SEPARATOR ', ') AS indexes_found
FROM information_schema.statistics
WHERE table_schema = DATABASE()
  AND table_name = 'users'
  AND column_name IN ('email', 'lrn');

SELECT 'research PDF hash protection' AS check_name,
       IF(
         EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='researches' AND column_name='file_hash')
         AND EXISTS(SELECT 1 FROM information_schema.statistics WHERE table_schema=DATABASE() AND table_name='researches' AND index_name='uq_researches_file_hash'),
         'PASS',
         'RUN 009_research_file_hash.sql'
       ) AS result;

SELECT 'comments workflow columns' AS check_name,
       SUM(column_name='deleted_at') AS deleted_at,
       SUM(column_name='is_deleted') AS is_deleted,
       SUM(column_name='parent_id') AS parent_id,
       IF(SUM(column_name IN ('deleted_at','is_deleted','parent_id'))=3, 'PASS', 'RUN 007 and/or 008') AS result
FROM information_schema.columns
WHERE table_schema=DATABASE() AND table_name='comments';


SELECT 'review_helpful_votes.id AUTO_INCREMENT' AS check_name,
       IF(LOWER(extra) LIKE '%auto_increment%', 'PASS', 'RUN 015_feedback_helpful_votes.sql') AS result,
       column_type,
       extra
FROM information_schema.columns
WHERE table_schema = DATABASE() AND table_name = 'review_helpful_votes' AND column_name = 'id';
