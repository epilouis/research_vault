<?php
/**
 * Research award helpers.
 * The schema expected here matches the ResearchVault award migration:
 * research_awards(id, research_id, competition_name, award_title, placement,
 * competition_year, description, winner_photo, created_by, created_at)
 */


function rv_awards_table_exists(mysqli $conn): bool
{
    static $cache = [];
    $key = spl_object_id($conn);
    if (array_key_exists($key, $cache)) return $cache[$key];

    try {
        $result = $conn->query("SHOW TABLES LIKE 'research_awards'");
        $cache[$key] = $result && $result->num_rows > 0;
        if ($result) $result->free();
    } catch (Throwable $e) {
        $cache[$key] = false;
    }
    return $cache[$key];
}


function rv_awards_has_winner_photo_column(mysqli $conn): bool
{
    static $cache = [];
    $key = spl_object_id($conn);
    if (array_key_exists($key, $cache)) return $cache[$key];

    if (!rv_awards_table_exists($conn)) return $cache[$key] = false;
    $result = $conn->query("SHOW COLUMNS FROM research_awards LIKE 'winner_photo'");
    $cache[$key] = $result && $result->num_rows > 0;
    if ($result) $result->free();
    return $cache[$key];
}

function rv_award_photo_select(mysqli $conn, string $alias = ''): string
{
    $prefix = $alias !== '' ? rtrim($alias, '.') . '.' : '';
    return rv_awards_has_winner_photo_column($conn)
        ? $prefix . 'winner_photo'
        : 'NULL AS winner_photo';
}

function rv_award_medal(?string $placement, ?string $awardTitle = null): string
{
    $value = strtolower(trim((string)$placement . ' ' . (string)$awardTitle));
    if ($value === '') return '🏅';
    if (preg_match('/\b(champion|grand winner|grand champion|overall winner)\b/u', $value)) return '🏆';
    if (preg_match('/\b(1st|first|gold|1st place|first place)\b/u', $value)) return '🥇';
    if (preg_match('/\b(2nd|second|silver|2nd place|second place)\b/u', $value)) return '🥈';
    if (preg_match('/\b(3rd|third|bronze|3rd place|third place)\b/u', $value)) return '🥉';
    if (preg_match('/\b(best|special|choice|innovation|presenter)\b/u', $value)) return '⭐';
    return '🏅';
}

function rv_award_rank(?string $placement, ?string $awardTitle = null): int
{
    $value = strtolower(trim((string)$placement . ' ' . (string)$awardTitle));
    if (preg_match('/\b(champion|grand winner|grand champion|overall winner)\b/u', $value)) return 0;
    if (preg_match('/\b(1st|first|gold|1st place|first place)\b/u', $value)) return 1;
    if (preg_match('/\b(2nd|second|silver|2nd place|second place)\b/u', $value)) return 2;
    if (preg_match('/\b(3rd|third|bronze|3rd place|third place)\b/u', $value)) return 3;
    return 9;
}

function rv_get_research_awards(mysqli $conn, int $researchId): array
{
    if (!rv_awards_table_exists($conn)) return [];
    $stmt = $conn->prepare(
        "SELECT id, research_id, competition_name, award_title, placement, competition_year, description, " . rv_award_photo_select($conn) . ", created_by, created_at
         FROM research_awards
         WHERE research_id = ?
         ORDER BY competition_year DESC, id DESC"
    );
    if (!$stmt) return [];
    $stmt->bind_param('i', $researchId);
    $stmt->execute();
    $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
    $stmt->close();

    usort($rows, static function(array $a, array $b): int {
        $yearCmp = ((int)$b['competition_year']) <=> ((int)$a['competition_year']);
        if ($yearCmp !== 0) return $yearCmp;
        $rankCmp = rv_award_rank($a['placement'] ?? '', $a['award_title'] ?? '') <=> rv_award_rank($b['placement'] ?? '', $b['award_title'] ?? '');
        if ($rankCmp !== 0) return $rankCmp;
        return ((int)$b['id']) <=> ((int)$a['id']);
    });

    return $rows;
}

function rv_get_awards_map(mysqli $conn, array $researchIds): array
{
    if (!rv_awards_table_exists($conn)) return [];
    $ids = array_values(array_unique(array_filter(array_map('intval', $researchIds), static fn($id) => $id > 0)));
    if (!$ids) return [];

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $types = str_repeat('i', count($ids));
    $stmt = $conn->prepare(
        "SELECT id, research_id, competition_name, award_title, placement, competition_year, description, " . rv_award_photo_select($conn) . ", created_by, created_at
         FROM research_awards
         WHERE research_id IN ($placeholders)
         ORDER BY competition_year DESC, id DESC"
    );
    if (!$stmt) return [];
    $stmt->bind_param($types, ...$ids);
    $stmt->execute();
    $result = $stmt->get_result();
    $map = [];
    while ($row = $result->fetch_assoc()) {
        $rid = (int)$row['research_id'];
        $map[$rid][] = $row;
    }
    $stmt->close();

    foreach ($map as &$rows) {
        usort($rows, static function(array $a, array $b): int {
            $yearCmp = ((int)$b['competition_year']) <=> ((int)$a['competition_year']);
            if ($yearCmp !== 0) return $yearCmp;
            return rv_award_rank($a['placement'] ?? '', $a['award_title'] ?? '') <=> rv_award_rank($b['placement'] ?? '', $b['award_title'] ?? '');
        });
    }
    unset($rows);

    return $map;
}

function rv_is_luisaliksik_award(array $award): bool
{
    return strtolower(trim((string)($award['competition_name'] ?? ''))) === 'luisaliksik';
}

function rv_award_summary(array $award): string
{
    $parts = [];
    if (!empty($award['placement'])) $parts[] = trim((string)$award['placement']);
    if (!empty($award['award_title'])) $parts[] = trim((string)$award['award_title']);
    return implode(' · ', $parts);
}
