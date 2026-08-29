<?php
// upload_process.php - Simple version
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/research_dedup.php';
require_once 'includes/ai.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    die(json_encode(['success' => false, 'message' => 'Access denied. Admin only.']));
}

$response = ['success' => false, 'message' => '', 'errors' => []];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!rv_verify_csrf($_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null))) {
        http_response_code(403);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Invalid or expired request token.']);
        exit;
    }
    // Get form data
    $title = trim($_POST['title'] ?? '');
    $authors = trim($_POST['authors'] ?? '');
    $strand = trim($_POST['strand'] ?? '');
    $year = intval($_POST['year'] ?? date('Y'));
    $abstract = trim($_POST['abstract'] ?? '');
    
    // Validate inputs
    if (empty($title)) $response['errors'][] = 'Title is required';
    if (empty($authors)) $response['errors'][] = 'Authors are required';
    if (empty($strand)) $response['errors'][] = 'Strand is required';
    if (empty($abstract)) $response['errors'][] = 'Abstract is required';
    
    $file_hash = null;

    // Check file
    if (!isset($_FILES['pdf']) || $_FILES['pdf']['error'] !== UPLOAD_ERR_OK) {
        $response['errors'][] = 'Please select a PDF file';
    } else {
        $file = $_FILES['pdf'];
        
        // Check file type
        $allowed_types = ['application/pdf'];
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $file_type = $finfo->file($file['tmp_name']);
        
        if (!in_array($file_type, $allowed_types)) {
            $response['errors'][] = 'Only PDF files are allowed';
        }
        
        // Check file size (10MB)
        if ($file['size'] > 10 * 1024 * 1024) {
            $response['errors'][] = 'File must be less than 10MB';
        }

        if (empty($response['errors'])) {
            if (!rv_ensure_research_hash_schema($conn)) {
                $response['errors'][] = 'Duplicate protection is not initialized. Run anti_duplicate_researches.sql in phpMyAdmin.';
            } else {
                $file_hash = rv_pdf_sha256($file['tmp_name']);
                if ($file_hash === null) {
                    $response['errors'][] = 'Could not fingerprint the PDF';
                } else {
                    rv_backfill_missing_research_hashes($conn);
                    $duplicate = rv_find_duplicate_research($conn, $file_hash);
                    if ($duplicate) {
                        $response['errors'][] = rv_duplicate_research_message($duplicate);
                    }
                }
            }
        }
    }
    
    // If no errors, process
    if (empty($response['errors'])) {
        // Create uploads folder if not exists
        $upload_dir = 'uploads/researches/';
        if (!is_dir($upload_dir)) {
            mkdir($upload_dir, 0755, true);
        }
        
        // Never preserve the client-supplied extension.
        $filename = 'research_' . bin2hex(random_bytes(16)) . '.pdf';
        $filepath = $upload_dir . $filename;
        
        // Move uploaded file
        if (move_uploaded_file($file['tmp_name'], $filepath)) {
            // Save to database with the PDF fingerprint.
            $user_id = (int)$_SESSION['user_id'];
            $stmt = $conn->prepare("INSERT INTO researches (user_id, title, authors, strand, year, abstract, pdf_path, file_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("isssisss", $user_id, $title, $authors, $strand, $year, $abstract, $filepath, $file_hash);

            try {
                if ($stmt->execute()) {
                    $newResearchId = (int)$stmt->insert_id;
                    if ($newResearchId > 0) {
                        rv_ai_mark_stale($conn, $newResearchId);
                    }
                    $response['success'] = true;
                    $response['message'] = 'Research uploaded successfully!';
                } else {
                    error_log('Research upload database error: ' . $stmt->error);
                    $response['errors'][] = 'Database error while saving the research.';
                    if (is_file($filepath)) {
                        unlink($filepath);
                    }
                }
            } catch (mysqli_sql_exception $e) {
                if ((int)$e->getCode() === 1062) {
                    $duplicate = rv_find_duplicate_research($conn, (string)$file_hash);
                    $response['errors'][] = $duplicate
                        ? rv_duplicate_research_message($duplicate)
                        : 'Duplicate PDF detected. This exact file already exists in Research Vault.';
                } else {
                    error_log('Research upload database error: ' . $e->getMessage());
                    $response['errors'][] = 'Database error while saving the research.';
                }

                if (is_file($filepath)) {
                    unlink($filepath);
                }
            }
            $stmt->close();
        } else {
            $response['errors'][] = 'Failed to upload file';
        }
    }
    
    // If there are errors, create a message from them
    if (!empty($response['errors'])) {
        $response['message'] = implode(', ', $response['errors']);
    }
}

header('Content-Type: application/json');
echo json_encode($response);
?>