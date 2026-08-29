-- ResearchVault Phase 2 upload repair.
--
-- Restores AUTO_INCREMENT on researches.id without deleting or renumbering rows.
-- MariaDB can reject a parent-column ALTER while foreign keys reference that
-- column, even when FOREIGN_KEY_CHECKS is disabled. This migration therefore:
--   1. discovers every foreign key that references researches.id;
--   2. saves its exact columns and ON DELETE / ON UPDATE rules;
--   3. drops those constraints temporarily;
--   4. adds AUTO_INCREMENT while preserving the current integer type; and
--   5. recreates every saved constraint.
--
-- Run this migration while the site is in maintenance mode and only after a
-- database backup. A best-effort error handler restores constraints already
-- dropped if a later statement fails.

DROP PROCEDURE IF EXISTS rv_fix_researches_id_auto_increment;

DELIMITER $$

CREATE PROCEDURE rv_fix_researches_id_auto_increment()
main_block: BEGIN
    DECLARE rv_id_column_type VARCHAR(255) DEFAULT NULL;
    DECLARE rv_id_is_auto_increment INT DEFAULT 0;
    DECLARE rv_id_is_primary INT DEFAULT 0;
    DECLARE rv_previous_fk_checks INT DEFAULT 1;
    DECLARE rv_previous_group_concat_max_len BIGINT DEFAULT 1024;
    DECLARE rv_fk_max_sequence INT DEFAULT 0;
    DECLARE rv_sequence INT DEFAULT 1;
    DECLARE rv_constraint_was_dropped TINYINT DEFAULT 0;
    DECLARE rv_temp_table_ready TINYINT DEFAULT 0;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        BEGIN
            DECLARE CONTINUE HANDLER FOR SQLEXCEPTION SET @rv_cleanup_error = 1;
            DEALLOCATE PREPARE rv_migration_statement;
        END;

        IF rv_temp_table_ready = 1 THEN
            SET FOREIGN_KEY_CHECKS = 0;
            SET rv_sequence = 1;
            SELECT COALESCE(MAX(sequence_number), 0)
              INTO rv_fk_max_sequence
              FROM rv_research_fk_backup;

            WHILE rv_sequence <= rv_fk_max_sequence DO
                SELECT was_dropped, add_sql
                  INTO rv_constraint_was_dropped, @rv_restore_sql
                  FROM rv_research_fk_backup
                 WHERE sequence_number = rv_sequence;

                IF rv_constraint_was_dropped = 1 THEN
                    BEGIN
                        DECLARE CONTINUE HANDLER FOR SQLEXCEPTION SET @rv_restore_error = 1;
                        PREPARE rv_restore_statement FROM @rv_restore_sql;
                        EXECUTE rv_restore_statement;
                        DEALLOCATE PREPARE rv_restore_statement;
                    END;
                END IF;

                SET rv_sequence = rv_sequence + 1;
            END WHILE;
        END IF;

        SET FOREIGN_KEY_CHECKS = rv_previous_fk_checks;
        SET SESSION group_concat_max_len = rv_previous_group_concat_max_len;
        RESIGNAL;
    END;

    SET rv_previous_fk_checks = @@FOREIGN_KEY_CHECKS;
    SET rv_previous_group_concat_max_len = @@SESSION.group_concat_max_len;
    SET SESSION group_concat_max_len = 65535;

    IF DATABASE() IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Select the Research Vault database before running migration 010.';
    END IF;

    SELECT column_type
      INTO rv_id_column_type
      FROM information_schema.columns
     WHERE table_schema = DATABASE()
       AND table_name = 'researches'
       AND column_name = 'id'
     LIMIT 1;

    IF rv_id_column_type IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'researches.id does not exist; no changes were made.';
    END IF;

    SELECT COUNT(*)
      INTO rv_id_is_auto_increment
      FROM information_schema.columns
     WHERE table_schema = DATABASE()
       AND table_name = 'researches'
       AND column_name = 'id'
       AND LOWER(extra) LIKE '%auto_increment%';

    IF rv_id_is_auto_increment > 0 THEN
        SET SESSION group_concat_max_len = rv_previous_group_concat_max_len;
        SELECT 'researches.id already uses AUTO_INCREMENT' AS researchvault_migration;
        LEAVE main_block;
    END IF;

    SELECT COUNT(*)
      INTO rv_id_is_primary
      FROM information_schema.statistics
     WHERE table_schema = DATABASE()
       AND table_name = 'researches'
       AND column_name = 'id'
       AND index_name = 'PRIMARY';

    IF rv_id_is_primary = 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'researches.id is not the primary key; inspect the table before running migration 010.';
    END IF;

    DROP TEMPORARY TABLE IF EXISTS rv_research_fk_backup;
    CREATE TEMPORARY TABLE rv_research_fk_backup (
        sequence_number INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        child_schema VARCHAR(64) NOT NULL,
        child_table VARCHAR(64) NOT NULL,
        constraint_name VARCHAR(64) NOT NULL,
        drop_sql TEXT NOT NULL,
        add_sql TEXT NOT NULL,
        was_dropped TINYINT(1) NOT NULL DEFAULT 0
    ) ENGINE = InnoDB;
    SET rv_temp_table_ready = 1;

    INSERT INTO rv_research_fk_backup
        (child_schema, child_table, constraint_name, drop_sql, add_sql)
    SELECT
        kcu.constraint_schema,
        kcu.table_name,
        kcu.constraint_name,
        CONCAT(
            'ALTER TABLE `', REPLACE(kcu.table_schema, '`', '``'),
            '`.`', REPLACE(kcu.table_name, '`', '``'),
            '` DROP FOREIGN KEY `', REPLACE(kcu.constraint_name, '`', '``'), '`'
        ),
        CONCAT(
            'ALTER TABLE `', REPLACE(kcu.table_schema, '`', '``'),
            '`.`', REPLACE(kcu.table_name, '`', '``'),
            '` ADD CONSTRAINT `', REPLACE(kcu.constraint_name, '`', '``'),
            '` FOREIGN KEY (',
            GROUP_CONCAT(
                CONCAT('`', REPLACE(kcu.column_name, '`', '``'), '`')
                ORDER BY kcu.ordinal_position SEPARATOR ', '
            ),
            ') REFERENCES `',
            REPLACE(MAX(kcu.referenced_table_schema), '`', '``'),
            '`.`', REPLACE(MAX(kcu.referenced_table_name), '`', '``'),
            '` (',
            GROUP_CONCAT(
                CONCAT('`', REPLACE(kcu.referenced_column_name, '`', '``'), '`')
                ORDER BY kcu.ordinal_position SEPARATOR ', '
            ),
            ')',
            CASE
                WHEN MAX(rc.match_option) IS NULL OR MAX(rc.match_option) = 'NONE' THEN ''
                ELSE CONCAT(' MATCH ', MAX(rc.match_option))
            END,
            ' ON DELETE ', MAX(rc.delete_rule),
            ' ON UPDATE ', MAX(rc.update_rule)
        )
    FROM information_schema.key_column_usage AS kcu
    INNER JOIN information_schema.referential_constraints AS rc
        ON rc.constraint_schema = kcu.constraint_schema
       AND rc.table_name = kcu.table_name
       AND rc.constraint_name = kcu.constraint_name
    WHERE EXISTS (
        SELECT 1
        FROM information_schema.key_column_usage AS referenced_key
        WHERE referenced_key.constraint_schema = kcu.constraint_schema
          AND referenced_key.table_name = kcu.table_name
          AND referenced_key.constraint_name = kcu.constraint_name
          AND referenced_key.referenced_table_schema = DATABASE()
          AND referenced_key.referenced_table_name = 'researches'
          AND referenced_key.referenced_column_name = 'id'
    )
    GROUP BY
        kcu.constraint_schema,
        kcu.table_schema,
        kcu.table_name,
        kcu.constraint_name;

    SET FOREIGN_KEY_CHECKS = 0;
    SELECT COALESCE(MAX(sequence_number), 0)
      INTO rv_fk_max_sequence
      FROM rv_research_fk_backup;

    SET rv_sequence = 1;
    WHILE rv_sequence <= rv_fk_max_sequence DO
        SELECT drop_sql
          INTO @rv_migration_sql
          FROM rv_research_fk_backup
         WHERE sequence_number = rv_sequence;

        UPDATE rv_research_fk_backup
           SET was_dropped = 1
         WHERE sequence_number = rv_sequence;

        PREPARE rv_migration_statement FROM @rv_migration_sql;
        EXECUTE rv_migration_statement;
        DEALLOCATE PREPARE rv_migration_statement;

        SET rv_sequence = rv_sequence + 1;
    END WHILE;

    SET @rv_migration_sql = CONCAT(
        'ALTER TABLE `', REPLACE(DATABASE(), '`', '``'),
        '`.`researches` MODIFY COLUMN `id` ',
        rv_id_column_type,
        ' NOT NULL AUTO_INCREMENT'
    );
    PREPARE rv_migration_statement FROM @rv_migration_sql;
    EXECUTE rv_migration_statement;
    DEALLOCATE PREPARE rv_migration_statement;

    SET rv_sequence = 1;
    WHILE rv_sequence <= rv_fk_max_sequence DO
        SELECT add_sql
          INTO @rv_migration_sql
          FROM rv_research_fk_backup
         WHERE sequence_number = rv_sequence;

        PREPARE rv_migration_statement FROM @rv_migration_sql;
        EXECUTE rv_migration_statement;
        DEALLOCATE PREPARE rv_migration_statement;

        UPDATE rv_research_fk_backup
           SET was_dropped = 0
         WHERE sequence_number = rv_sequence;

        SET rv_sequence = rv_sequence + 1;
    END WHILE;

    SET FOREIGN_KEY_CHECKS = rv_previous_fk_checks;
    SET SESSION group_concat_max_len = rv_previous_group_concat_max_len;

    SELECT column_name, column_type, column_key, extra
      FROM information_schema.columns
     WHERE table_schema = DATABASE()
       AND table_name = 'researches'
       AND column_name = 'id';

    DROP TEMPORARY TABLE IF EXISTS rv_research_fk_backup;
END$$

DELIMITER ;

CALL rv_fix_researches_id_auto_increment();
DROP PROCEDURE IF EXISTS rv_fix_researches_id_auto_increment;
