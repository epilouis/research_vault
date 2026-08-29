<?php
require_once __DIR__ . '/../includes/security.php';
rv_start_session();
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/search_utils.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

function rv_json_exit(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (!isset($_SESSION['user_id'])) {
    rv_json_exit(['success' => false, 'message' => 'Your session has expired. Please sign in again.'], 401);
}

$role = (string)($_SESSION['role'] ?? 'student');
$isAdminViewer = $role === 'admin';

$search = trim((string)($_GET['search'] ?? ''));
$strand = trim((string)($_GET['strand'] ?? ''));
$author = trim((string)($_GET['author'] ?? ''));
$sort = trim((string)($_GET['sort'] ?? 'newest'));
$currentPage = max(1, (int)($_GET['page'] ?? 1));
$perPage = 10;
$currentYearMax = (int)date('Y') + 1;

$yearFrom = isset($_GET['year_from']) && $_GET['year_from'] !== ''
    ? max(1900, min($currentYearMax, (int)$_GET['year_from']))
    : null;
$yearTo = isset($_GET['year_to']) && $_GET['year_to'] !== ''
    ? max(1900, min($currentYearMax, (int)$_GET['year_to']))
    : null;

if ($yearFrom !== null && $yearTo !== null && $yearFrom > $yearTo) {
    [$yearFrom, $yearTo] = [$yearTo, $yearFrom];
}

$allowedSorts = [
    'newest' => 'r.uploaded_at DESC',
    'oldest' => 'r.uploaded_at ASC',
    'title_az' => 'r.title ASC',
    'title_za' => 'r.title DESC',
    'most_downloaded' => 'COALESCE(r.download_count, 0) DESC, r.uploaded_at DESC',
    'highest_rated' => 'COALESCE(r.rating_avg, 0) DESC, COALESCE(r.rating_count, 0) DESC, r.uploaded_at DESC',
];
if (!isset($allowedSorts[$sort])) {
    $sort = 'newest';
}
$orderBy = $allowedSorts[$sort];

$searchCorrection = rv_search_correct_query($conn, $search, false);
$searchForQuery = (string)($searchCorrection['corrected'] ?? $search);
$authorCorrection = rv_search_correct_query($conn, $author, false);
$authorForQuery = (string)($authorCorrection['corrected'] ?? $author);

$whereConditions = [];
$filterParams = [];
$paramTypes = '';

if ($search !== '') {
    $term = '%' . $searchForQuery . '%';
    $whereConditions[] = "(r.title LIKE ? OR r.authors LIKE ? OR r.abstract LIKE ? OR r.doi LIKE ? OR
                          u.first_name LIKE ? OR u.middle_name LIKE ? OR u.last_name LIKE ? OR
                          CONCAT_WS(' ', u.first_name, u.middle_name, u.last_name) LIKE ?)";
    for ($i = 0; $i < 8; $i++) {
        $filterParams[] = $term;
        $paramTypes .= 's';
    }
}

if ($author !== '') {
    $whereConditions[] = 'r.authors LIKE ?';
    $filterParams[] = '%' . $authorForQuery . '%';
    $paramTypes .= 's';
}

if ($strand !== '') {
    $whereConditions[] = 'r.strand = ?';
    $filterParams[] = $strand;
    $paramTypes .= 's';
}

if ($yearFrom !== null) {
    $whereConditions[] = 'r.year >= ?';
    $filterParams[] = $yearFrom;
    $paramTypes .= 'i';
}

if ($yearTo !== null) {
    $whereConditions[] = 'r.year <= ?';
    $filterParams[] = $yearTo;
    $paramTypes .= 'i';
}

$whereClause = $whereConditions ? ' WHERE ' . implode(' AND ', $whereConditions) : '';

$countSql = "SELECT COUNT(*) AS total FROM researches r JOIN users u ON r.user_id = u.id" . $whereClause;
if ($filterParams) {
    $stmt = $conn->prepare($countSql);
    $stmt->bind_param($paramTypes, ...$filterParams);
    $stmt->execute();
    $total = (int)$stmt->get_result()->fetch_assoc()['total'];
    $stmt->close();
} else {
    $result = $conn->query($countSql);
    $total = $result ? (int)$result->fetch_assoc()['total'] : 0;
}

$totalPages = max(1, (int)ceil($total / $perPage));
$currentPage = min($currentPage, $totalPages);
$offset = ($currentPage - 1) * $perPage;

$sql = "
    SELECT
        r.*,
        CONCAT_WS(' ', u.first_name, NULLIF(u.middle_name, ''), u.last_name) AS uploader
    FROM researches r
    JOIN users u ON r.user_id = u.id
    {$whereClause}
    ORDER BY {$orderBy}
    LIMIT ? OFFSET ?
";

$stmt = $conn->prepare($sql);
$params = $filterParams;
$params[] = $perPage;
$params[] = $offset;
$types = $paramTypes . 'ii';
$stmt->bind_param($types, ...$params);
$stmt->execute();
$result = $stmt->get_result();

$projectRoot = dirname(__DIR__);
$items = [];
while ($row = $result->fetch_assoc()) {
    $pdfPath = trim((string)($row['pdf_path'] ?? ''));
    $absolutePdf = $pdfPath !== ''
        ? (str_starts_with($pdfPath, DIRECTORY_SEPARATOR) ? $pdfPath : $projectRoot . DIRECTORY_SEPARATOR . ltrim(str_replace(['/', '\\'], DIRECTORY_SEPARATOR, $pdfPath), DIRECTORY_SEPARATOR))
        : '';

    $items[] = [
        'id' => (int)$row['id'],
        'doi' => (string)($row['doi'] ?? ''),
        'title' => (string)($row['title'] ?? ''),
        'authors' => (string)($row['authors'] ?? ''),
        'strand' => (string)($row['strand'] ?? ''),
        'year' => $row['year'] !== null ? (int)$row['year'] : null,
        'abstract' => (string)($row['abstract'] ?? ''),
        'uploaded_at' => (string)($row['uploaded_at'] ?? ''),
        'date_published' => (string)($row['date_published'] ?? ''),
        'uploader' => trim((string)($row['uploader'] ?? '')),
        'download_count' => (int)($row['download_count'] ?? 0),
        'rating_avg' => (float)($row['rating_avg'] ?? 0),
        'rating_count' => (int)($row['rating_count'] ?? 0),
        'can_admin_download' => $isAdminViewer && $absolutePdf !== '' && is_file($absolutePdf),
    ];
}
$stmt->close();

$strands = [];
$strandResult = $conn->query("SELECT DISTINCT strand FROM researches WHERE strand IS NOT NULL AND strand != '' ORDER BY strand");
if ($strandResult) {
    while ($row = $strandResult->fetch_assoc()) {
        $strands[] = (string)$row['strand'];
    }
}

$from = $total > 0 ? (($currentPage - 1) * $perPage + 1) : 0;
$to = min($currentPage * $perPage, $total);

rv_json_exit([
    'success' => true,
    'items' => $items,
    'strands' => $strands,
    'filters' => [
        'search' => $search,
        'strand' => $strand,
        'author' => $author,
        'year_from' => $yearFrom,
        'year_to' => $yearTo,
        'sort' => $sort,
    ],
    'corrections' => [
        'search' => [
            'changed' => !empty($searchCorrection['changed']),
            'original' => $search,
            'corrected' => $searchForQuery,
        ],
        'author' => [
            'changed' => !empty($authorCorrection['changed']),
            'original' => $author,
            'corrected' => $authorForQuery,
        ],
    ],
    'pagination' => [
        'page' => $currentPage,
        'per_page' => $perPage,
        'total' => $total,
        'total_pages' => $totalPages,
        'from' => $from,
        'to' => $to,
    ],
    'meta' => [
        'max_year' => $currentYearMax,
        'role' => $role,
    ],
]);
