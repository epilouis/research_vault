<?php
// upload_process.php - Simple version
session_start();
include 'db.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    die(json_encode(['success' => false, 'message' => 'Access denied. Admin only.']));
}

$response = ['success' => false, 'message' => '', 'errors' => []];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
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
    
    // Check file
    if (!isset($_FILES['pdf']) || $_FILES['pdf']['error'] !== UPLOAD_ERR_OK) {
        $response['errors'][] = 'Please select a PDF file';
    } else {
        $file = $_FILES['pdf'];
        
        // Check file type
        $allowed_types = ['application/pdf'];
        $file_type = mime_content_type($file['tmp_name']);
        
        if (!in_array($file_type, $allowed_types)) {
            $response['errors'][] = 'Only PDF files are allowed';
        }
        
        // Check file size (10MB)
        if ($file['size'] > 10 * 1024 * 1024) {
            $response['errors'][] = 'File must be less than 10MB';
        }
    }
    
    // If no errors, process
    if (empty($response['errors'])) {
        // Create uploads folder if not exists
        $upload_dir = 'uploads/';
        if (!is_dir($upload_dir)) {
            mkdir($upload_dir, 0755, true);
        }
        
        // Generate unique filename
        $file_ext = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = uniqid() . '_' . time() . '.' . $file_ext;
        $filepath = $upload_dir . $filename;
        
        // Move uploaded file
        if (move_uploaded_file($file['tmp_name'], $filepath)) {
            // Save to database
            $user_id = $_SESSION['user_id'];
            $stmt = $conn->prepare("INSERT INTO researches (user_id, title, authors, strand, year, abstract, pdf_path) VALUES (?, ?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("isssiss", $user_id, $title, $authors, $strand, $year, $abstract, $filepath);
            
            if ($stmt->execute()) {
                $response['success'] = true;
                $response['message'] = 'Research uploaded successfully!';
            } else {
                $response['errors'][] = 'Database error: ' . $stmt->error;
                // Delete uploaded file
                if (file_exists($filepath)) {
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