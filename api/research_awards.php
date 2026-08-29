<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../includes/security.php';
rv_start_session();

if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Please sign in again.']);
    exit;
}

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/research_awards.php';

$userId = (int)$_SESSION['user_id'];
$roleStmt = $conn->prepare("SELECT role FROM users WHERE id = ? LIMIT 1");
$roleStmt->bind_param('i', $userId);
$roleStmt->execute();
$roleRow = $roleStmt->get_result()->fetch_assoc();
$roleStmt->close();
if (!$roleRow || ($roleRow['role'] ?? '') !== 'admin') {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Administrator access is required.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'POST requests only.']);
    exit;
}

if (!rv_verify_csrf(isset($_POST['csrf_token']) ? (string)$_POST['csrf_token'] : null)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Your request token expired. Refresh the page and try again.']);
    exit;
}

$action = strtolower(trim((string)($_POST['action'] ?? '')));

function rv_award_api_text(string $key, int $max = 255): string {
    $value = trim((string)($_POST[$key] ?? ''));
    return substr($value, 0, $max);
}

function rv_award_safe_delete_photo(?string $storedPath): void {
    $storedPath = trim((string)$storedPath);
    if ($storedPath === '' || !str_starts_with($storedPath, 'uploads/award_winners/')) return;

    $uploadRoot = realpath(__DIR__ . '/../uploads/award_winners');
    $target = realpath(__DIR__ . '/../' . $storedPath);
    if ($uploadRoot && $target && str_starts_with($target, $uploadRoot . DIRECTORY_SEPARATOR) && is_file($target)) {
        @unlink($target);
    }
}

function rv_award_store_winner_photo(array $file): string {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) return '';
    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('The winners photo could not be uploaded.');
    }
    if (($file['size'] ?? 0) < 1 || (int)$file['size'] > 5 * 1024 * 1024) {
        throw new RuntimeException('The winners photo must be 5 MB or smaller.');
    }
    if (empty($file['tmp_name']) || !is_uploaded_file($file['tmp_name'])) {
        throw new RuntimeException('Invalid image upload.');
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = (string)$finfo->file($file['tmp_name']);
    $extensions = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];
    if (!isset($extensions[$mime])) {
        throw new RuntimeException('Winner photos must be JPG, PNG, or WebP.');
    }
    if (@getimagesize($file['tmp_name']) === false) {
        throw new RuntimeException('The uploaded file is not a valid image.');
    }

    $directory = __DIR__ . '/../uploads/award_winners';
    if (!is_dir($directory) && !mkdir($directory, 0755, true) && !is_dir($directory)) {
        throw new RuntimeException('Could not create the award photo upload folder.');
    }

    $filename = 'winner_' . bin2hex(random_bytes(16)) . '.' . $extensions[$mime];
    $destination = $directory . DIRECTORY_SEPARATOR . $filename;
    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        throw new RuntimeException('Could not save the winners photo.');
    }

    return 'uploads/award_winners/' . $filename;
}

try {
    $photoColumnReady = rv_awards_has_winner_photo_column($conn);

    if ($action === 'delete') {
        $awardId = (int)($_POST['award_id'] ?? 0);
        if ($awardId < 1) throw new RuntimeException('Invalid award record.');

        $oldPhoto = null;
        if ($photoColumnReady) {
            $photoStmt = $conn->prepare("SELECT winner_photo FROM research_awards WHERE id = ? LIMIT 1");
            $photoStmt->bind_param('i', $awardId);
            $photoStmt->execute();
            $oldPhoto = $photoStmt->get_result()->fetch_assoc()['winner_photo'] ?? null;
            $photoStmt->close();
        }

        $stmt = $conn->prepare("DELETE FROM research_awards WHERE id = ?");
        $stmt->bind_param('i', $awardId);
        $stmt->execute();
        $deleted = $stmt->affected_rows > 0;
        $stmt->close();
        if (!$deleted) throw new RuntimeException('Award record was not found.');
        if ($oldPhoto) rv_award_safe_delete_photo($oldPhoto);

        echo json_encode(['success' => true, 'message' => 'Award removed.']);
        exit;
    }

    if (!in_array($action, ['add', 'update'], true)) {
        throw new RuntimeException('Unknown award action.');
    }

    $awardId = (int)($_POST['award_id'] ?? 0);
    $researchId = (int)($_POST['research_id'] ?? 0);
    $competition = rv_award_api_text('competition_name', 150);
    $awardTitle = rv_award_api_text('award_title', 150);
    $placement = rv_award_api_text('placement', 50);
    $year = (int)($_POST['competition_year'] ?? 0);
    $description = rv_award_api_text('description', 4000);
    $removePhoto = isset($_POST['remove_winner_photo']) && (string)$_POST['remove_winner_photo'] === '1';
    $hasPhotoUpload = isset($_FILES['winner_photo']) && ($_FILES['winner_photo']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;

    if (($hasPhotoUpload || $removePhoto) && !$photoColumnReady) {
        throw new RuntimeException('Winner photo support is not enabled in the database yet. Run the winner-photo SQL migration first.');
    }

    if ($researchId < 1) throw new RuntimeException('Choose a research paper.');
    if ($competition === '') throw new RuntimeException('Competition name is required.');
    if ($awardTitle === '') throw new RuntimeException('Award title is required.');
    if ($year < 2000 || $year > ((int)date('Y') + 1)) throw new RuntimeException('Enter a valid competition year.');

    $researchStmt = $conn->prepare("SELECT id FROM researches WHERE id = ? LIMIT 1");
    $researchStmt->bind_param('i', $researchId);
    $researchStmt->execute();
    $researchExists = (bool)$researchStmt->get_result()->fetch_assoc();
    $researchStmt->close();
    if (!$researchExists) throw new RuntimeException('The selected research no longer exists.');

    $newPhotoPath = '';
    if ($hasPhotoUpload) {
        $newPhotoPath = rv_award_store_winner_photo($_FILES['winner_photo']);
    }

    if ($action === 'add') {
        $dup = $conn->prepare("SELECT id FROM research_awards WHERE research_id = ? AND LOWER(competition_name) = LOWER(?) AND LOWER(award_title) = LOWER(?) AND LOWER(COALESCE(placement, '')) = LOWER(?) AND competition_year = ? LIMIT 1");
        $dup->bind_param('isssi', $researchId, $competition, $awardTitle, $placement, $year);
        $dup->execute();
        $alreadyExists = (bool)$dup->get_result()->fetch_assoc();
        $dup->close();
        if ($alreadyExists) {
            if ($newPhotoPath) rv_award_safe_delete_photo($newPhotoPath);
            throw new RuntimeException('That exact award is already attached to this research.');
        }

        if ($photoColumnReady) {
            $stmt = $conn->prepare("INSERT INTO research_awards (research_id, competition_name, award_title, placement, competition_year, description, winner_photo, created_by) VALUES (?, ?, ?, NULLIF(?, ''), ?, NULLIF(?, ''), NULLIF(?, ''), ?)");
            $stmt->bind_param('isssissi', $researchId, $competition, $awardTitle, $placement, $year, $description, $newPhotoPath, $userId);
        } else {
            $stmt = $conn->prepare("INSERT INTO research_awards (research_id, competition_name, award_title, placement, competition_year, description, created_by) VALUES (?, ?, ?, NULLIF(?, ''), ?, NULLIF(?, ''), ?)");
            $stmt->bind_param('isssisi', $researchId, $competition, $awardTitle, $placement, $year, $description, $userId);
        }
        $stmt->execute();
        $newId = $stmt->insert_id;
        $stmt->close();
        echo json_encode(['success' => true, 'message' => 'Award added successfully.', 'award_id' => $newId, 'winner_photo' => $newPhotoPath]);
        exit;
    }

    if ($awardId < 1) {
        if ($newPhotoPath) rv_award_safe_delete_photo($newPhotoPath);
        throw new RuntimeException('Invalid award record.');
    }

    $oldPhoto = '';
    if ($photoColumnReady) {
        $currentStmt = $conn->prepare("SELECT winner_photo FROM research_awards WHERE id = ? LIMIT 1");
        $currentStmt->bind_param('i', $awardId);
        $currentStmt->execute();
        $currentRow = $currentStmt->get_result()->fetch_assoc();
        $currentStmt->close();
        if (!$currentRow) {
            if ($newPhotoPath) rv_award_safe_delete_photo($newPhotoPath);
            throw new RuntimeException('Award record was not found.');
        }
        $oldPhoto = trim((string)($currentRow['winner_photo'] ?? ''));
    }

    if ($photoColumnReady) {
        $finalPhoto = $newPhotoPath !== '' ? $newPhotoPath : ($removePhoto ? '' : $oldPhoto);
        $stmt = $conn->prepare("UPDATE research_awards SET research_id = ?, competition_name = ?, award_title = ?, placement = NULLIF(?, ''), competition_year = ?, description = NULLIF(?, ''), winner_photo = NULLIF(?, '') WHERE id = ?");
        $stmt->bind_param('isssissi', $researchId, $competition, $awardTitle, $placement, $year, $description, $finalPhoto, $awardId);
    } else {
        $stmt = $conn->prepare("UPDATE research_awards SET research_id = ?, competition_name = ?, award_title = ?, placement = NULLIF(?, ''), competition_year = ?, description = NULLIF(?, '') WHERE id = ?");
        $stmt->bind_param('isssisi', $researchId, $competition, $awardTitle, $placement, $year, $description, $awardId);
    }
    $stmt->execute();
    $stmt->close();

    if ($photoColumnReady && ($removePhoto || $newPhotoPath !== '') && $oldPhoto !== '' && $oldPhoto !== ($newPhotoPath ?: '')) {
        rv_award_safe_delete_photo($oldPhoto);
    }

    echo json_encode(['success' => true, 'message' => 'Award updated successfully.', 'winner_photo' => $photoColumnReady ? ($newPhotoPath !== '' ? $newPhotoPath : ($removePhoto ? '' : $oldPhoto)) : null]);
} catch (Throwable $e) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
