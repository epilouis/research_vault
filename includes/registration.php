<?php
require_once __DIR__ . '/schema.php';

/**
 * Registration-specific database compatibility helpers.
 * These helpers only inspect schema; they never CREATE or ALTER objects.
 */

function rv_registration_users_schema(mysqli $conn): array
{
    $result = $conn->query('SHOW COLUMNS FROM `users`');
    if (!$result) {
        throw new RuntimeException('Unable to inspect users table: ' . $conn->error);
    }

    $columns = [];
    while ($row = $result->fetch_assoc()) {
        $name = strtolower((string)($row['Field'] ?? ''));
        if ($name !== '') {
            $columns[$name] = $row;
        }
    }
    $result->free();

    $required = ['id', 'first_name', 'last_name', 'email', 'lrn', 'password_hash', 'role', 'verified'];
    $missing = array_values(array_filter($required, static fn(string $name): bool => !isset($columns[$name])));
    if ($missing) {
        throw new RuntimeException('users table is missing required auth column(s): ' . implode(', ', $missing));
    }

    $idExtra = strtolower((string)($columns['id']['Extra'] ?? ''));
    if (strpos($idExtra, 'auto_increment') === false) {
        throw new RuntimeException('users.id must be AUTO_INCREMENT for registration and email verification.');
    }

    $verifiedType = strtolower((string)($columns['verified']['Type'] ?? ''));
    if (!preg_match('/^(?:tinyint|smallint|mediumint|int|bigint|bit|bool|boolean)/i', $verifiedType)) {
        throw new RuntimeException('users.verified must support numeric 0/1 values; declared type is ' . $verifiedType . '.');
    }

    return $columns;
}

function rv_registration_codes_schema_assert(mysqli $conn): void
{
    $result = $conn->query('SHOW COLUMNS FROM `registration_codes`');
    if (!$result) {
        throw new RuntimeException('Unable to inspect registration_codes table: ' . $conn->error);
    }

    $columns = [];
    while ($row = $result->fetch_assoc()) {
        $name = strtolower((string)($row['Field'] ?? ''));
        if ($name !== '') $columns[$name] = true;
    }
    $result->free();

    $required = ['id', 'code', 'is_active', 'expires_at', 'used_count', 'max_uses'];
    $missing = array_values(array_filter($required, static fn(string $name): bool => !isset($columns[$name])));
    if ($missing) {
        throw new RuntimeException('registration_codes table is missing required column(s): ' . implode(', ', $missing));
    }
}

function rv_registration_parse_enum_values(string $type): array
{
    if (!preg_match('/^enum\((.*)\)$/i', trim($type), $match)) {
        return [];
    }

    preg_match_all("/'((?:[^'\\\\]|\\\\.)*)'/", $match[1], $values);
    return array_map(static function (string $value): string {
        return stripcslashes($value);
    }, $values[1] ?? []);
}

function rv_registration_role_score(string $value): int
{
    $normalized = strtolower(trim($value));
    $normalized = preg_replace('/[\s_-]+/', '', $normalized) ?? $normalized;
    return match ($normalized) {
        'student' => 100,
        'stu' => 90,
        's' => 80,
        'learner' => 70,
        'pupil' => 60,
        'studentuser' => 50,
        default => str_contains($normalized, 'student') ? 40 : 0,
    };
}

/**
 * Resolve a value that is actually valid for the existing role column.
 * ENUM values are selected from the declared enum. VARCHAR/CHAR values are
 * inferred from existing student-like rows/defaults, then bounded by length.
 */
function rv_registration_student_role(mysqli $conn, array $usersSchema): string
{
    $meta = $usersSchema['role'] ?? null;
    if (!$meta) {
        throw new RuntimeException('users.role metadata is unavailable.');
    }

    $type = strtolower((string)($meta['Type'] ?? ''));
    $enumValues = rv_registration_parse_enum_values($type);
    if ($enumValues) {
        $best = null;
        $bestScore = 0;
        foreach ($enumValues as $value) {
            $score = rv_registration_role_score($value);
            if ($score > $bestScore) {
                $best = $value;
                $bestScore = $score;
            }
        }
        if ($best !== null) {
            return $best;
        }
        throw new RuntimeException('users.role ENUM does not contain a recognizable student value. Declared values: ' . implode(', ', $enumValues));
    }

    if (!preg_match('/^(?:var)?char\((\d+)\)/i', $type, $lengthMatch)) {
        throw new RuntimeException('Unsupported users.role column type for registration: ' . $type);
    }
    $maxLength = (int)$lengthMatch[1];

    // Prefer an already-used student-like value when the table has data.
    $result = $conn->query("SELECT role, COUNT(*) AS total FROM users WHERE role IS NOT NULL AND TRIM(role) <> '' GROUP BY role ORDER BY total DESC");
    if ($result) {
        $best = null;
        $bestScore = 0;
        while ($row = $result->fetch_assoc()) {
            $value = (string)($row['role'] ?? '');
            if (strlen($value) > $maxLength) continue;
            $score = rv_registration_role_score($value);
            if ($score > $bestScore) {
                $best = $value;
                $bestScore = $score;
            }
        }
        $result->free();
        if ($best !== null) {
            return $best;
        }
    }

    $default = $meta['Default'] ?? null;
    if (is_string($default) && $default !== '' && strlen($default) <= $maxLength && rv_registration_role_score($default) > 0) {
        return $default;
    }

    // VARCHAR/CHAR accepts arbitrary text within its declared length. Choose
    // the most expressive canonical student value that physically fits.
    foreach (['student', 'stu', 's'] as $candidate) {
        if (strlen($candidate) <= $maxLength) {
            return $candidate;
        }
    }

    throw new RuntimeException('users.role is too short to store a student role value.');
}

function rv_registration_bind_dynamic(mysqli_stmt $stmt, string $types, array &$values): void
{
    if (strlen($types) !== count($values)) {
        throw new LogicException('Registration bind type/value count mismatch.');
    }

    $refs = [];
    foreach ($values as $key => &$value) {
        $refs[$key] =& $value;
    }
    unset($value);

    if (!$stmt->bind_param($types, ...$refs)) {
        throw new RuntimeException('Account parameter binding failed: ' . $stmt->error);
    }
}

function rv_registration_insert_user(mysqli $conn, array $usersSchema, array $data): int
{
    $columns = ['first_name', 'last_name', 'email', 'lrn', 'password_hash', 'role', 'verified'];
    $values = [
        (string)$data['first_name'],
        (string)$data['last_name'],
        (string)$data['email'],
        (string)$data['lrn'],
        (string)$data['password_hash'],
        (string)$data['role'],
        0,
    ];
    $types = 'ssssssi';

    if (isset($usersSchema['middle_name'])) {
        array_splice($columns, 1, 0, ['middle_name']);
        array_splice($values, 1, 0, [(string)($data['middle_name'] ?? '')]);
        $types = substr($types, 0, 1) . 's' . substr($types, 1);
    }
    if (isset($usersSchema['profile_pic'])) {
        $columns[] = 'profile_pic';
        $values[] = (string)($data['profile_pic'] ?? 'default.png');
        $types .= 's';
    }
    if (isset($usersSchema['terms_agreed_at'])) {
        $columns[] = 'terms_agreed_at';
        $values[] = (string)($data['terms_agreed_at'] ?? date('Y-m-d H:i:s'));
        $types .= 's';
    }

    $quotedColumns = implode(', ', array_map(static fn(string $name): string => '`' . $name . '`', $columns));
    $placeholders = implode(', ', array_fill(0, count($columns), '?'));
    $sql = "INSERT INTO `users` ({$quotedColumns}) VALUES ({$placeholders})";

    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        throw new RuntimeException('Account insert preparation failed: ' . $conn->error);
    }

    try {
        rv_registration_bind_dynamic($stmt, $types, $values);
        if (!$stmt->execute()) {
            throw new RuntimeException('Account insert failed: ' . $stmt->error, (int)$stmt->errno);
        }
        $userId = (int)$stmt->insert_id;
        if ($userId <= 0) {
            throw new RuntimeException('Account insert succeeded but no user id was returned.');
        }
        return $userId;
    } finally {
        $stmt->close();
    }
}
