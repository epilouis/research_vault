<?php
// research.php - WITH COMMENT REPLIES, REACTIONS AND DELETION

// Start output buffering to prevent header errors
ob_start();

// Required includes
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

// Set page title
$pageTitle = 'Research Details';

// Initialize messages
$success_message = '';
$error_message = '';

// Get DOI from URL
$doi = isset($_GET['doi']) ? trim($_GET['doi']) : '';

// Redirect if no DOI
if (empty($doi)) {
    header('Location: all_researches.php');
    ob_end_clean();
    exit();
}

// Get research ID first for form processing
$stmt = $conn->prepare("SELECT id FROM researches WHERE doi = ?");
$stmt->bind_param("s", $doi);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    ob_end_clean();
    die('Research not found.');
}

$research = $result->fetch_assoc();
$research_id = $research['id'];
$stmt->close();

// Get current user info early so $role is available for form processing
$user_id = $_SESSION['user_id'];
$user = $conn->query("SELECT * FROM users WHERE id = $user_id")->fetch_assoc();

// Set user info
if ($user) {
    $profilePic = !empty($user['profile_pic']) && file_exists('uploads/' . $user['profile_pic']) 
        ? 'uploads/' . $user['profile_pic'] 
        : 'uploads/default.png';
    
    // Build full name
    $name = trim($user['first_name'] . ' ' . 
                (!empty($user['middle_name']) ? $user['middle_name'] . ' ' : '') . 
                $user['last_name']);
    
    // If name is empty, use email
    if (empty(trim($name))) {
        $name = $user['email'];
    }
    
    $role = isset($user['role']) ? $user['role'] : 'student';
} else {
    // Handle case where user doesn't exist
    $profilePic = 'uploads/default.png';
    $name = 'Unknown User';
    $role = 'student';
}

// Process form submissions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Handle rating submission
    if (isset($_POST['rating'])) {
        $rating = intval($_POST['rating']);
        
        if ($rating >= 1 && $rating <= 5) {
            // Check if user already rated
            $checkStmt = $conn->prepare("SELECT id FROM ratings WHERE user_id = ? AND research_id = ?");
            $checkStmt->bind_param("ii", $_SESSION['user_id'], $research_id);
            $checkStmt->execute();
            $checkResult = $checkStmt->get_result();
            
            if ($checkResult->num_rows > 0) {
                // Update existing rating
                $updateStmt = $conn->prepare("UPDATE ratings SET rating = ? WHERE user_id = ? AND research_id = ?");
                $updateStmt->bind_param("iii", $rating, $_SESSION['user_id'], $research_id);
                if ($updateStmt->execute()) {
                    $success_message = "Rating updated successfully!";
                }
                $updateStmt->close();
            } else {
                // Insert new rating
                $insertStmt = $conn->prepare("INSERT INTO ratings (user_id, research_id, rating) VALUES (?, ?, ?)");
                $insertStmt->bind_param("iii", $_SESSION['user_id'], $research_id, $rating);
                if ($insertStmt->execute()) {
                    $success_message = "Rating submitted successfully!";
                }
                $insertStmt->close();
            }
            
            // Redirect to avoid form resubmission
            header("Location: research.php?doi=" . urlencode($doi));
            ob_end_clean();
            exit();
        }
    }
    
    // Handle comment submission (top-level)
    if (isset($_POST['comment']) && !empty(trim($_POST['comment']))) {
        $comment = trim($_POST['comment']);
        $parent_id = isset($_POST['parent_id']) ? intval($_POST['parent_id']) : 0;
        
        // Check if it's a reply or top-level comment
        if ($parent_id > 0) {
            // It's a reply - use regular form submission instead of AJAX
            $commentStmt = $conn->prepare("INSERT INTO comments (user_id, research_id, comment, parent_id) VALUES (?, ?, ?, ?)");
            $commentStmt->bind_param("iisi", $_SESSION['user_id'], $research_id, $comment, $parent_id);
        } else {
            // It's a top-level comment
            $commentStmt = $conn->prepare("INSERT INTO comments (user_id, research_id, comment) VALUES (?, ?, ?)");
            $commentStmt->bind_param("iis", $_SESSION['user_id'], $research_id, $comment);
        }
        
        if ($commentStmt->execute()) {
            $success_message = "Comment posted successfully!";
        } else {
            $error_message = "Failed to post comment. Please try again.";
        }
        $commentStmt->close();
        
        // Redirect to avoid form resubmission
        header("Location: research.php?doi=" . urlencode($doi));
        ob_end_clean();
        exit();
    }
    
    // Handle comment deletion
    if (isset($_POST['delete_comment'])) {
        $comment_id = intval($_POST['delete_comment']);
        
        // Get the role again to be safe
        $result = deleteComment($conn, $comment_id, $_SESSION['user_id'], $role);
        if ($result['success']) {
            $success_message = $result['message'];
        } else {
            $error_message = $result['message'];
        }
        
        // Redirect to avoid form resubmission
        header("Location: research.php?doi=" . urlencode($doi));
        ob_end_clean();
        exit();
    }
}

// Fetch full research details for display
$stmt = $conn->prepare("SELECT r.*, 
       CONCAT(
           u.first_name, 
           ' ', 
           CASE WHEN u.middle_name IS NOT NULL AND u.middle_name != '' 
                THEN CONCAT(u.middle_name, ' ') 
                ELSE '' 
           END,
           u.last_name
       ) as uploader 
FROM researches r 
JOIN users u ON r.user_id = u.id 
WHERE r.doi = ?");
$stmt->bind_param("s", $doi);
$stmt->execute();
$result = $stmt->get_result();
$research = $result->fetch_assoc();
$stmt->close();

// Get average rating
$ratingData = getAverageRating($conn, $research['id']);

// Get user's rating (if any)
$userRating = getUserRating($conn, $user_id, $research['id']);

// Get nested comments
$nested_comments = getNestedComments($conn, $research['id']);

// Set current page for sidebar highlighting
$currentPageFile = 'research.php';
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light dark">
<title>ResearchVault — <?php echo $pageTitle; ?></title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<style>

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

:root {
    --primary-purple: #7C3AED;
    --secondary-purple: #8B5CF6;
    --light-purple: #A78BFA;
    --accent-yellow: #FBBF24;
    --secondary-yellow: #F59E0B;
    --dark-bg: #0F172A;
    --card-bg-light: #FFFFFF;
    --card-bg-dark: #1E293B;
    --text-light: #1F2937;
    --text-dark: #F8FAFC;
    --sidebar-bg-light: #7C3AED;
    --sidebar-bg-dark: #1E293B;
    --hover-light: #F3F4F6;
    --hover-dark: #334155;
    --border-light: #E5E7EB;
    --border-dark: #374151;
}

/* Force dark mode text colors to be visible */
[data-theme="light"] {
    --primary-color: var(--primary-purple);
    --secondary-color: var(--secondary-purple);
    --accent-color: var(--accent-yellow);
    --bg-color: #FAFAFA;
    --card-bg: var(--card-bg-light);
    --text-primary: #1F2937 !important;
    --text-secondary: #6B7280 !important;
    --sidebar-bg: var(--sidebar-bg-light);
    --hover-color: var(--hover-light);
    --border-color: var(--border-light);
    --shadow-color: rgba(0, 0, 0, 0.1);
    color-scheme: light;
}

[data-theme="dark"] {
    --primary-color: var(--light-purple);
    --secondary-color: var(--secondary-purple);
    --accent-color: var(--secondary-yellow);
    --bg-color: var(--dark-bg);
    --card-bg: var(--card-bg-dark);
    --text-primary: #F8FAFC !important;
    --text-secondary: #CBD5E1 !important;
    --sidebar-bg: var(--sidebar-bg-dark);
    --hover-color: var(--hover-dark);
    --border-color: var(--border-dark);
    --shadow-color: rgba(0, 0, 0, 0.3);
    color-scheme: dark;
}

/* Ensure text colors are forced */
* {
    box-sizing: border-box;
    transition: background-color 0.3s ease, border-color 0.3s ease;
    color: var(--text-primary) !important;
}

html, body {
    height: 100%;
    margin: 0;
    font-family: 'Inter', sans-serif;
    background: var(--bg-color);
    color: var(--text-primary) !important;
    overflow-x: hidden;
}

body {
    position: relative;
}

/* Explicitly set text colors for all elements */
h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn) {
    color: var(--text-primary) !important;
}

/* Specifically target problematic elements */
.text-gray-600, .text-gray-500, .text-gray-400, .text-gray-300,
.text-gray-700, .text-gray-800, .text-gray-900,
.dark\:text-gray-300, .dark\:text-gray-400, .dark\:text-gray-500 {
    color: var(--text-secondary) !important;
}

/* Theme Toggle Button */
.theme-toggle {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 1000;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    border: none;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
    transition: all 0.3s ease;
}

.theme-toggle:hover {
    transform: scale(1.1) rotate(15deg);
    box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
}

/* Main Layout */
.app-container {
    display: flex;
    min-height: 100vh;
    width: 100%;
}

/* Sidebar */
.left-panel {
    width: 18rem;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 100;
    display: flex;
    flex-direction: column;
    padding: 1.5rem 1rem;
    background: var(--sidebar-bg);
    color: white;
    box-shadow: 3px 0 15px var(--shadow-color);
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
}

.left-panel::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent-yellow), var(--primary-purple), var(--accent-yellow));
}

/* Main Content Area */
.right-panel {
    flex: 1;
    padding: 2rem;
    background: var(--bg-color);
    min-height: 100vh;
    overflow-y: auto;
    position: relative;
    margin-left: 18rem;
    box-sizing: border-box;
}

/* Mobile Styles */
@media (max-width: 768px) {
    .left-panel {
        position: fixed;
        width: 280px;
        transform: translateX(-100%);
        transition: transform 0.3s ease-in-out;
    }

    .left-panel.open {
        transform: translateX(0);
    }

    .sidebar-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 99;
    }

    .sidebar-overlay.open {
        opacity: 1;
        visibility: visible;
    }

    .right-panel {
        margin-left: 0;
        padding: 1rem;
        padding-top: 4rem !important;
    }

    /* Hamburger button */
    .hamburger {
        display: flex !important;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
        border: none;
        color: white;
        cursor: pointer;
        z-index: 1001 !important;
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        transition: all 0.3s ease;
        position: fixed !important;
        top: 1rem !important;
        left: 1rem !important;
        width: 44px !important;
        height: 44px !important;
        font-size: 1.25rem !important;
        border-radius: 10px;
    }

    .hamburger:hover {
        transform: scale(1.05);
    }

    /* Close button inside sidebar */
    .sidebar-close {
        display: flex !important;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #EF4444, #DC2626);
        border: none;
        color: white;
        font-size: 1.25rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        position: absolute !important;
        top: 1rem;
        right: 1rem;
        z-index: 102;
        width: 38px;
        height: 38px;
        transition: all 0.3s ease;
    }

    .sidebar-close:hover {
        transform: scale(1.1);
    }

    body.mobile-open {
        overflow: hidden;
    }

    .dashboard-header {
        padding-top: 0.5rem !important;
        margin-top: 0 !important;
        margin-bottom: 1rem !important;
    }
    
    .main-heading {
        font-size: 1.5rem !important;
    }
}

@media (min-width: 769px) {
    .hamburger,
    .sidebar-close {
        display: none !important;
    }
}

/* Buttons */
.load-btn {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 0.875rem 1rem;
    border-radius: 10px;
    font-weight: 500;
    color: white !important;
    background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
    margin-bottom: 0.5rem;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
    font-size: 0.95rem;
    text-decoration: none;
    box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2);
}

.load-btn:hover { 
    transform: translateY(-2px);
    background: linear-gradient(135deg, var(--secondary-purple), var(--primary-purple));
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.load-btn.active {
    background: linear-gradient(135deg, var(--accent-yellow), var(--primary-purple));
}

/* Typography */
.main-heading {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary) !important;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Glass Cards */
.glass-card {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    transition: all 0.3s ease;
    position: relative;
    box-shadow: 0 4px 12px var(--shadow-color);
}

.glass-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px var(--shadow-color);
    border-color: var(--primary-color);
}

/* Teacher Cards */
.teacher-card {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.25rem;
    transition: all 0.3s ease;
    cursor: pointer;
    box-shadow: 0 2px 8px var(--shadow-color);
}

.teacher-card:hover { 
    transform: translateY(-3px);
    box-shadow: 0 6px 20px var(--shadow-color);
    border-color: var(--primary-color);
    background: linear-gradient(135deg, var(--card-bg), rgba(124, 58, 237, 0.05));
}

/* Analytics Cards */
.analytics-card {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    transition: all 0.3s ease;
    text-align: center;
    box-shadow: 0 2px 8px var(--shadow-color);
    position: relative;
    overflow: hidden;
}

.analytics-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent-yellow), var(--primary-purple));
}

.analytics-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px var(--shadow-color);
}

.analytics-card .icon {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
}

/* Custom Scrollbar */
.right-panel::-webkit-scrollbar {
    width: 8px;
}

.right-panel::-webkit-scrollbar-track {
    background: var(--hover-color);
    border-radius: 4px;
}

.right-panel::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary-purple), var(--accent-yellow));
    border-radius: 4px;
}

/* Chart Container */
.chart-container {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    box-shadow: 0 2px 8px var(--shadow-color);
    width: 100%;
}

/* Responsive Grid Layouts */
.responsive-grid {
    display: grid;
    gap: 1rem;
    width: 100%;
}

/* Teachers Grid */
.teachers-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

/* Analytics Grid */
.analytics-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}

/* Header Layout */
.dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
}

.header-content {
    flex: 1;
    min-width: 300px;
}

/* Modal Styles */
.modal {
    position: fixed;
    top: 0;
    left: 18rem;
    width: calc(100% - 18rem);
    height: 100%;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.7);
    z-index: 1000;
    backdrop-filter: blur(5px);
}

.modal.open {
    display: flex;
}

.modal-content {
    background: var(--card-bg);
    border-radius: 16px;
    padding: 2rem;
    max-width: 600px;
    width: 90%;
    position: relative;
    z-index: 1010;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    border: 1px solid var(--border-color);
}

.modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: linear-gradient(135deg, #EF4444, #DC2626);
    border: none;
    color: white;
    font-size: 1.25rem;
    cursor: pointer;
    z-index: 1020;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.modal-close:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
}

/* Mobile Modal Adjustments */
@media (max-width: 768px) {
    .modal {
        left: 0;
        width: 100%;
        padding: 1rem;
    }
    
    .modal-content {
        width: 95%;
        max-height: 85vh;
    }
}

.modal-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    color: var(--text-primary) !important;
    background: linear-gradient(135deg, var(--accent-yellow), var(--primary-purple));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Form Styles */
.form-group {
    margin-bottom: 1.25rem;
}

.form-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary) !important;
    font-weight: 500;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
}

.form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: var(--card-bg) !important;
    border: 1px solid var(--border-color) !important;
    border-radius: 8px;
    color: var(--text-primary) !important;
    font-size: 1rem;
    transition: all 0.3s ease;
}

.form-input:focus {
    outline: none;
    border-color: var(--primary-color) !important;
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1) !important;
    background: var(--card-bg) !important;
}

.form-input::placeholder {
    color: var(--text-secondary) !important;
    opacity: 0.7;
}

select.form-input {
    background: var(--card-bg) url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e") no-repeat right 0.5rem center/1.5em 1.5em !important;
    color: var(--text-primary) !important;
}

select.form-input option {
    background: var(--card-bg) !important;
    color: var(--text-primary) !important;
}

textarea.form-input {
    background: var(--card-bg) !important;
    color: var(--text-primary) !important;
    border-color: var(--border-color) !important;
    resize: vertical;
}

.file-input {
    padding: 0.75rem;
    background: var(--hover-color) !important;
    border: 2px dashed var(--border-color) !important;
    cursor: pointer;
    color: var(--text-secondary) !important;
}

.file-input:hover {
    border-color: var(--primary-color) !important;
    background: var(--card-bg) !important;
}

/* Submit Button */
.submit-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.875rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white !important;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 1rem;
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
}

/* Edit Profile Styles */
.edit-profile-container {
    max-width: 600px;
    margin: 0 auto;
    padding: 1rem;
}

.edit-profile-card {
    background: var(--card-bg);
    border-radius: 16px;
    border: 1px solid var(--border-color);
    padding: 2rem;
    box-shadow: 0 8px 24px var(--shadow-color);
}

.preview-container {
    background: var(--hover-color) !important;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    border: 1px solid var(--border-color) !important;
}

.preview-image {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--primary-color);
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
}

.btn-gradient {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white !important;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.btn-gradient:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
}

/* Alert Messages */
.alert {
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: var(--hover-color) !important;
    border: 1px solid var(--border-color) !important;
    color: var(--text-primary) !important;
}

.alert-success {
    border-color: rgba(34, 197, 94, 0.3) !important;
}

.alert-error {
    border-color: rgba(239, 68, 68, 0.3) !important;
}

/* Pagination */
.pagination {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-color) !important;
}

.page-btn {
    padding: 0.5rem 1rem;
    border: 1px solid var(--border-color) !important;
    background: var(--card-bg) !important;
    color: var(--text-primary) !important;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
}

.page-btn:hover {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow)) !important;
    color: white !important;
    border-color: transparent !important;
    transform: translateY(-2px);
}

.page-btn.active {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow)) !important;
    color: white !important;
    border-color: transparent !important;
}

/* Show More Button */
.show-more-btn {
    display: block;
    width: 200px;
    margin: 2rem auto;
    padding: 0.875rem 1.5rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white !important;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.show-more-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
}

/* Extra small screens */
@media (max-width: 480px) {
    .hamburger {
        top: 0.75rem !important;
        left: 0.75rem !important;
        width: 40px !important;
        height: 40px !important;
    }
    
    .right-panel {
        padding: 0.75rem !important;
        padding-top: 4.5rem !important;
    }
    
    .main-heading {
        font-size: 1.5rem !important;
    }
    
    .analytics-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 0.75rem !important;
    }
    
    .teachers-grid {
        grid-template-columns: 1fr !important;
    }
    
    .analytics-card {
        padding: 1rem !important;
    }
    
    .analytics-card .icon {
        font-size: 1.75rem !important;
    }
    
    .theme-toggle {
        bottom: 1rem;
        right: 1rem;
        width: 44px;
        height: 44px;
    }
}

/* Print Styles */
@media print {
    .left-panel,
    .hamburger,
    .sidebar-close,
    .sidebar-overlay,
    .modal,
    .theme-toggle {
        display: none !important;
    }
    
    .right-panel {
        width: 100%;
        margin-left: 0;
        padding: 0;
        background: white;
        color: black !important;
    }
}

/* Loading Spinner */
.loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(124, 58, 237, 0.3);
    border-radius: 50%;
    border-top-color: var(--primary-purple);
    animation: spin 1s ease-in-out infinite;
    vertical-align: middle;
    margin-right: 8px;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Toast Notifications */
.toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #EF4444;
    color: white !important;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 10000;
    animation: slideIn 0.3s ease;
}

.toast button {
    background: none;
    border: none;
    color: white !important;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 0;
    margin-left: 10px;
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

/* Badge Styles */
.badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
}

.badge-purple {
    background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(139, 92, 246, 0.15)) !important;
    color: var(--primary-purple) !important;
    border: 1px solid rgba(124, 58, 237, 0.3) !important;
}

.badge-yellow {
    background: linear-gradient(135deg, rgba(251, 191, 36, 0.15), rgba(245, 158, 11, 0.15)) !important;
    color: var(--accent-yellow) !important;
    border: 1px solid rgba(251, 191, 36, 0.3) !important;
}

/* Table Styles */
.table-container {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    overflow: hidden;
    box-shadow: 0 2px 8px var(--shadow-color);
}

.table-header {
    background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
    color: white !important;
    padding: 1rem;
    font-weight: 600;
}

.table-container table {
    width: 100%;
    border-collapse: collapse;
}

.table-container th {
    background: var(--hover-color);
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    color: var(--text-primary) !important;
    border-bottom: 2px solid var(--border-color);
}

.table-container td {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-primary) !important;
}

.table-container tr:hover {
    background: var(--hover-color);
}

/* Card Hover Effects */
.hover-lift {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px var(--shadow-color);
}

/* Gradient Text */
.gradient-text {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Custom Checkbox */
.custom-checkbox {
    width: 20px;
    height: 20px;
    border-radius: 6px;
    border: 2px solid var(--border-color);
    background: var(--card-bg);
    cursor: pointer;
    transition: all 0.3s ease;
}

.custom-checkbox:checked {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    border-color: transparent;
}

/* Loading Overlay */
#page-loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

#page-loader .loading-spinner {
    width: 50px;
    height: 50px;
    border-width: 4px;
}

/* Success Toast */
.toast.success {
    background: #10B981;
}

/* Modal Research List - FIXED FOR DARK MODE */
.modal-research-list {
    max-height: 60vh;
    overflow-y: auto;
}

.modal-research-item {
    background: var(--card-bg) !important;
    border: 1px solid var(--border-color) !important;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1rem;
    transition: all 0.3s ease;
}

.modal-research-item:hover {
    background: var(--hover-color) !important;
    border-color: var(--primary-color) !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px var(--shadow-color);
}

.modal-research-item h4 {
    color: var(--text-primary) !important;
    font-weight: 600;
    font-size: 1.125rem;
    margin-bottom: 0.75rem;
}

.modal-research-item p {
    color: var(--text-secondary) !important;
    font-size: 0.875rem;
    line-height: 1.5;
}

.modal-research-item .badge {
    font-size: 0.75rem;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-weight: 500;
}

.modal-filter-section {
    background: var(--hover-color) !important;
    border: 1px solid var(--border-color) !important;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
}

/* Action Button Styles */
.btn-action {
    background: var(--card-bg) !important;
    border: 1px solid var(--border-color) !important;
    color: var(--text-primary) !important;
    transition: all 0.3s ease;
}

.btn-action:hover {
    background: var(--hover-color) !important;
    transform: translateY(-1px);
}

/* Line clamp utility */
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Fix scrollbar colors in modals */
.modal-content::-webkit-scrollbar {
    width: 8px;
}

.modal-content::-webkit-scrollbar-track {
    background: var(--hover-color);
    border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary-purple), var(--accent-yellow));
    border-radius: 4px;
}

/* Dark mode specific fixes */
[data-theme="dark"] .text-gray-900,
[data-theme="dark"] .text-gray-800,
[data-theme="dark"] .text-gray-700,
[data-theme="dark"] .text-gray-600 {
    color: var(--text-primary) !important;
}

[data-theme="dark"] .bg-gray-100 {
    background-color: var(--hover-color) !important;
}

[data-theme="dark"] .border-gray-300 {
    border-color: var(--border-color) !important;
}

[data-theme="dark"] .dark\:bg-gray-800 {
    background-color: var(--card-bg) !important;
}

[data-theme="dark"] .dark\:border-gray-600 {
    border-color: var(--border-color) !important;
}

[data-theme="dark"] .dark\:text-gray-300 {
    color: var(--text-primary) !important;
}

[data-theme="dark"] .dark\:text-gray-400 {
    color: var(--text-secondary) !important;
}

[data-theme="dark"] .dark\:text-white {
    color: var(--text-primary) !important;
}

[data-theme="dark"] .dark\:hover\:bg-gray-700:hover {
    background-color: var(--hover-color) !important;
}

[data-theme="dark"] .dark\:hover\:bg-gray-800:hover {
    background-color: var(--card-bg) !important;
}

/* Fix checkbox colors in dark mode */
input[type="checkbox"] {
    accent-color: var(--primary-purple);
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: 4px;
    width: 18px;
    height: 18px;
}
/* Add to your CSS file */
.teacher-card {
    display: block;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
}
/* Code Generation Styles */
.code-result {
    margin-top: 1rem;
    padding: 1rem;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.1));
    border-radius: 8px;
    border: 2px dashed var(--primary-color);
}

.generated-code {
    font-family: monospace;
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--primary-color);
    text-align: center;
    padding: 0.5rem;
    background: var(--bg-card);
    border-radius: 6px;
    letter-spacing: 2px;
}

.code-stats {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
}

.code-stat {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
}

.code-stat.active {
    background: rgba(34, 197, 94, 0.15);
    color: #22c55e;
    border: 1px solid rgba(34, 197, 94, 0.3);
}

.code-stat.inactive {
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.3);
}

.code-stat.expired {
    background: rgba(245, 158, 11, 0.15);
    color: #f59e0b;
    border: 1px solid rgba(245, 158, 11, 0.3);
}

.code-stat.used-up {
    background: rgba(107, 114, 128, 0.15);
    color: #6b7280;
    border: 1px solid rgba(107, 114, 128, 0.3);
}

.copy-btn {
    margin-top: 0.5rem;
    padding: 6px 12px;
    border: 2px solid var(--primary-color);
    background: transparent;
    color: var(--primary-color);
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
}

.copy-btn:hover {
    background: var(--primary-color);
    color: white;
}

.code-list {
    margin-top: 1rem;
    max-height: 300px;
    overflow-y: auto;
}

.code-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    margin-bottom: 0.5rem;
    background: var(--bg-card);
}

.code-item:hover {
    border-color: var(--primary-color);
}

.code-info {
    flex: 1;
}

.code-value {
    font-family: monospace;
    font-weight: 600;
    color: var(--primary-color);
}

.code-meta {
    font-size: 0.8rem;
    color: var(--text-secondary);
    margin-top: 0.25rem;
}

.code-actions {
    display: flex;
    gap: 0.5rem;
}

.code-delete {
    background: none;
    border: none;
    color: #ef4444;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: var(--transition);
}

.code-delete:hover {
    background: rgba(239, 68, 68, 0.1);
}

/* Add these new styles for reactions */
.reaction-btn {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.reaction-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 8px var(--shadow-color);
}

.reaction-btn.liked {
    background: linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(34, 197, 94, 0.05));
    border-color: rgba(34, 197, 94, 0.3);
    color: #22c55e;
}

.reaction-btn.disliked {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.05));
    border-color: rgba(239, 68, 68, 0.3);
    color: #ef4444;
}

.comment-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
    flex-wrap: wrap;
}

.delete-comment-btn {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05));
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: #ef4444;
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.delete-comment-btn:hover {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.1));
    transform: translateY(-2px);
}

.deleted-comment {
    opacity: 0.6;
    font-style: italic;
    padding: 1rem;
    background: var(--hover-color);
    border-radius: 8px;
    border: 1px dashed var(--border-color);
}

.toast {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.toast.success {
    background: linear-gradient(135deg, #10B981, #059669);
}

.toast.error {
    background: linear-gradient(135deg, #EF4444, #DC2626);
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.comment-reply-form {
    margin-top: 1rem;
    margin-left: 2.5rem;
    border-left: 2px solid var(--border-color);
    padding-left: 1rem;
}

.reply-indicator {
    margin-left: 2.5rem;
    padding-left: 1rem;
    border-left: 2px solid var(--primary-color);
    position: relative;
}

.reply-indicator::before {
    content: '↪';
    position: absolute;
    left: -0.5rem;
    color: var(--primary-color);
    font-size: 0.875rem;
}

.reply-btn {
    background: var(--hover-color);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 4px 12px;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--text-secondary);
}

.reply-btn:hover {
    background: var(--primary-color);
    color: white !important;
    border-color: var(--primary-color);
    transform: translateY(-1px);
}

.show-replies-btn {
    background: none;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 4px 12px;
    font-size: 0.8rem;
    cursor: pointer;
    color: var(--text-secondary);
    margin-top: 0.5rem;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.show-replies-btn:hover {
    background: var(--hover-color);
    border-color: var(--primary-color);
    color: var(--primary-color);
}

.replies-container {
    margin-left: 2.5rem;
    border-left: 2px solid var(--border-color);
    padding-left: 1rem;
}

.cancel-reply-btn {
    background: none;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 4px 12px;
    font-size: 0.8rem;
    cursor: pointer;
    color: var(--text-secondary);
    margin-left: 0.5rem;
    transition: all 0.2s ease;
}

.cancel-reply-btn:hover {
    background: var(--hover-color);
    color: var(--primary-color);
}

.replying-to {
    background: var(--hover-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 0.75rem;
    margin-bottom: 1rem;
    font-size: 0.875rem;
}

.replying-to .replying-to-name {
    font-weight: 600;
    color: var(--primary-color);
}

.replying-to-close {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    float: right;
    font-size: 1rem;
}

.loading-reply {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(124, 58, 237, 0.3);
    border-radius: 50%;
    border-top-color: var(--primary-purple);
    animation: spin 1s ease-in-out infinite;
    vertical-align: middle;
}
</style>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
    🌓
</button>

<div class="app-container">
    <!-- Sidebar -->
    <aside id="sidebar" class="left-panel">
        <button id="sidebar-close" class="sidebar-close" aria-label="Close menu">×</button>
        
        <div class="flex items-center gap-3 mb-8">
            <div class="relative">
                <img src="logo.png" alt="ResearchVault Logo" class="h-10 w-10 rounded-lg border-2 border-white/20">
            </div>
            <h1 class="text-xl font-bold text-white">
                ResearchVault
            </h1>
        </div>
        
        <nav class="flex-1 space-y-2">
            <a href="dashboard.php" class="load-btn <?php echo $currentPageFile === 'dashboard.php' ? 'active' : ''; ?>">
                🏠 Dashboard
            </a>
            
            <?php if($role==='admin'): ?>
                <a href="upload_research.php" class="load-btn <?php echo $currentPageFile === 'upload_research.php' ? 'active' : ''; ?>">
                    ⬆️ Upload Research
                </a>
                
                <a href="adminpanel.php" class="load-btn <?php echo $currentPageFile === 'adminpanel.php' ? 'active' : ''; ?>">
                    🛡️ Admin Panel
                </a>
                
                <a href="create_admin.php" class="load-btn <?php echo $currentPageFile === 'create_admin.php' ? 'active' : ''; ?>">
                    👑 Create Admin
                </a>
            <?php endif; ?>
            
            <a href="all_researches.php" class="load-btn <?php echo $currentPageFile === 'all_researches.php' ? 'active' : ''; ?>">
                📚 All Researches
            </a>
            
            <a href="edit_profile.php" class="load-btn <?php echo $currentPageFile === 'edit_profile.php' ? 'active' : ''; ?>">
                ✨ Edit Profile
            </a>
            
            <a href="about.php" class="load-btn <?php echo $currentPageFile === 'about.php' ? 'active' : ''; ?>">
                ℹ️ About
            </a>
            
            <a href="logout.php" class="load-btn" style="background: linear-gradient(135deg, #EF4444, #DC2626);">
                🚪 Logout
            </a>
        </nav>
        
        <footer class="text-sm text-white/90 text-center mt-8 pt-4 border-t border-white/20">
            © <?php echo date("Y"); ?> Luis Y. Ferrer Jr. Senior High School
            <div class="text-xs mt-2 opacity-80">Empowering Research Excellence</div>
        </footer>
    </aside>

    <!-- Mobile Overlay -->
    <div id="overlay" class="sidebar-overlay"></div>

    <!-- Right Panel -->
    <main class="right-panel" id="main-content">
        <!-- Toast Notifications -->
        <?php if ($success_message): ?>
        <div class="toast success" id="successToast">
            ✅ <?php echo htmlspecialchars($success_message); ?>
        </div>
        <?php endif; ?>
        
        <?php if ($error_message): ?>
        <div class="toast error" id="errorToast">
            ❌ <?php echo htmlspecialchars($error_message); ?>
        </div>
        <?php endif; ?>

        <div class="dashboard-header">
            <div class="header-content">
                <div class="flex items-center gap-4 mb-4">
                    <button id="hamburger" class="hamburger" aria-label="Open menu">☰</button>
                    <div class="relative">
                        <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500">
                            <img src="<?= htmlspecialchars($profilePic); ?>" 
                                 alt="Profile Picture" 
                                 class="w-full h-full object-cover profile-pic-img">
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">Research Details</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);"><?php echo htmlspecialchars($name); ?></span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-4xl mx-auto">
            <!-- Research Details Card -->
            <div class="glass-card mb-6">
                <h1 class="text-3xl font-bold mb-4" style="color: var(--primary-color);"><?php echo htmlspecialchars($research['title']); ?></h1>
                
                <div class="flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-purple">
                        🎓 <?php echo htmlspecialchars($research['strand']); ?>
                    </span>
                    <span class="badge badge-yellow">
                        📅 <?php echo formatDate($research['uploaded_at']); ?>
                    </span>
                    <span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border-color: rgba(59, 130, 246, 0.3);">
                        📅 Year: <?php echo $research['year']; ?>
                    </span>
                    <span class="badge" style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border-color: rgba(34, 197, 94, 0.3);">
                        🔑 DOI: <?php echo htmlspecialchars($research['doi']); ?>
                    </span>
                </div>
                
                <div class="mb-4">
                    <p class="mb-2"><span class="font-semibold">📝 Authors:</span> <?php echo htmlspecialchars($research['authors']); ?></p>
                    <p class="mb-2"><span class="font-semibold">👤 Uploaded by:</span> <?php echo htmlspecialchars($research['uploader']); ?></p>
                </div>
                
                <div class="mb-6">
                    <h3 class="text-xl font-semibold mb-2">Abstract</h3>
                    <p class="text-justify leading-relaxed"><?php echo nl2br(htmlspecialchars($research['abstract'])); ?></p>
                </div>
                
                <?php if (!empty($research['pdf_path']) && file_exists($research['pdf_path'])): ?>
                <div class="flex gap-3">
                    <a href="<?php echo htmlspecialchars($research['pdf_path']); ?>" download 
                       class="btn-gradient">
                        📥 Download PDF
                    </a>
                    <!-- Updated View PDF link with DOI parameter -->
                    <a href="view_pdf.php?file=<?php echo urlencode($research['pdf_path']); ?>&doi=<?php echo urlencode($research['doi']); ?>" target="_blank"
                       class="btn-action px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                        👁️ View PDF
                    </a>
                </div>
                <?php endif; ?>
            </div>
            
            <!-- Rating Section -->
            <div class="glass-card mb-6">
                <h3 class="text-xl font-semibold mb-4">⭐ Ratings</h3>
                
                <div class="flex items-center gap-4 mb-6">
                    <div class="text-center">
                        <div class="text-4xl font-bold" style="color: var(--primary-color);"><?php echo $ratingData['average']; ?></div>
                        <div class="flex items-center justify-center mt-1">
                            <?php 
                            $average = $ratingData['average'];
                            for ($i = 1; $i <= 5; $i++): 
                                if ($i <= floor($average)): ?>
                                    <span class="text-yellow-500 text-xl">★</span>
                                <?php elseif ($i - 0.5 <= $average): ?>
                                    <span class="text-yellow-500 text-xl">⭐</span>
                                <?php else: ?>
                                    <span class="text-gray-300 text-xl">★</span>
                                <?php endif;
                            endfor; ?>
                        </div>
                        <p class="text-sm mt-1">Based on <?php echo $ratingData['count']; ?> ratings</p>
                    </div>
                    
                    <!-- Rating Form -->
                    <div class="flex-1">
                        <form method="POST" class="space-y-2">
                            <p class="text-sm mb-2">Rate this research:</p>
                            <div class="flex gap-1">
                                <?php for ($i = 1; $i <= 5; $i++): ?>
                                    <button type="submit" name="rating" value="<?php echo $i; ?>" 
                                            class="text-2xl transition-transform hover:scale-110 <?php echo ($userRating && $i <= $userRating) ? 'text-yellow-500' : 'text-gray-300'; ?>"
                                            title="Rate <?php echo $i; ?> star<?php echo $i > 1 ? 's' : ''; ?>">
                                        ★
                                    </button>
                                <?php endfor; ?>
                            </div>
                            <?php if ($userRating): ?>
                                <p class="text-sm mt-1">You rated this: <?php echo $userRating; ?> stars</p>
                            <?php endif; ?>
                        </form>
                    </div>
                </div>
            </div>
            
            <!-- Comments Section -->
            <div class="glass-card">
                <h3 class="text-xl font-semibold mb-4">💬 Comments & Replies</h3>
                
                <!-- Main Comment Form -->
                <form id="mainCommentForm" method="POST" class="mb-6">
                    <div class="form-group">
                        <label class="form-label" id="commentFormLabel">Add your comment:</label>
                        <div id="replyingTo" class="replying-to" style="display: none;">
                            <span class="replying-to-name" id="replyingToName"></span>
                            <button type="button" id="cancelReply" class="replying-to-close">×</button>
                        </div>
                        <textarea name="comment" id="commentText" class="form-input" rows="3" 
                                  placeholder="Share your thoughts about this research..." required></textarea>
                        <input type="hidden" name="parent_id" id="parentId" value="">
                    </div>
                    <button type="submit" class="submit-btn">
                        💬 Post Comment
                    </button>
                </form>
                
                <!-- Comments List -->
                <div class="space-y-6" id="commentsContainer">
                    <?php if (!empty($nested_comments)): ?>
                        <?php 
                        // Recursive function to display comments and replies
                        function displayComments($comments, $depth = 0) {
                            global $user_id, $role, $conn;
                            
                            foreach ($comments as $comment): 
                                $reactions = $comment['reaction_counts'];
                                $user_reaction = $comment['user_reaction'];
                        ?>
                            <div class="comment-item <?php echo $depth > 0 ? 'reply-indicator' : ''; ?>" 
                                 data-comment-id="<?php echo $comment['id']; ?>"
                                 style="margin-left: <?php echo $depth * 2.5; ?>rem;">
                                
                                <div class="border-b pb-4" style="border-color: var(--border-color);">
                                    <div class="flex items-start gap-3 mb-2">
                                        <div class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                                            <img src="<?php echo !empty($comment['profile_pic']) && file_exists('uploads/' . $comment['profile_pic']) 
                                                ? 'uploads/' . $comment['profile_pic'] 
                                                : 'uploads/default.png'; ?>" 
                                                 alt="<?php echo htmlspecialchars($comment['commenter_name']); ?>" 
                                                 class="w-full h-full object-cover">
                                        </div>
                                        <div class="flex-1">
                                            <div class="flex justify-between items-start">
                                                <div>
                                                    <p class="font-semibold"><?php echo htmlspecialchars($comment['commenter_name']); ?></p>
                                                    <p class="text-xs" style="color: var(--text-secondary);">
                                                        <?php echo formatDate($comment['created_at']); ?>
                                                    </p>
                                                </div>
                                                <?php if ($comment['commenter_id'] == $user_id || $role === 'admin'): ?>
                                                <form method="POST" class="delete-form">
                                                    <input type="hidden" name="delete_comment" value="<?php echo $comment['id']; ?>">
                                                    <button type="submit" class="delete-comment-btn" 
                                                            onclick="return confirm('Are you sure you want to delete this comment?');">
                                                        🗑️ Delete
                                                    </button>
                                                </form>
                                                <?php endif; ?>
                                            </div>
                                            <p class="mt-2 text-justify"><?php echo nl2br(htmlspecialchars($comment['comment'])); ?></p>
                                            
                                            <!-- Action Buttons -->
                                            <div class="comment-actions">
                                                <button class="reaction-btn like-btn <?php echo $user_reaction === 'like' ? 'liked' : ''; ?>" 
                                                        data-comment-id="<?php echo $comment['id']; ?>">
                                                    👍 <span class="like-count"><?php echo $reactions['likes'] ?? 0; ?></span>
                                                </button>
                                                <button class="reaction-btn dislike-btn <?php echo $user_reaction === 'dislike' ? 'disliked' : ''; ?>" 
                                                        data-comment-id="<?php echo $comment['id']; ?>">
                                                    👎 <span class="dislike-count"><?php echo $reactions['dislikes'] ?? 0; ?></span>
                                                </button>
                                                <button type="button" class="reply-btn" 
                                                        data-comment-id="<?php echo $comment['id']; ?>"
                                                        data-commenter-name="<?php echo htmlspecialchars($comment['commenter_name']); ?>">
                                                    💬 Reply
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <!-- Replies Section -->
                                    <?php if (!empty($comment['replies'])): ?>
                                        <div class="replies-container mt-4">
                                            <?php if (count($comment['replies']) > 2): ?>
                                                <button type="button" class="show-replies-btn" data-comment-id="<?php echo $comment['id']; ?>">
                                                    👁️ Show <?php echo count($comment['replies']); ?> replies
                                                </button>
                                                <div class="hidden-replies" id="replies-<?php echo $comment['id']; ?>" style="display: none;">
                                                    <?php displayComments($comment['replies'], $depth + 1); ?>
                                                </div>
                                            <?php else: ?>
                                                <?php displayComments($comment['replies'], $depth + 1); ?>
                                            <?php endif; ?>
                                        </div>
                                    <?php endif; ?>
                                </div>
                            </div>
                        <?php endforeach; 
                        } 
                        
                        // Display all comments
                        displayComments($nested_comments);
                        ?>
                    <?php else: ?>
                        <div class="text-center py-6" style="color: var(--text-secondary);">
                            <div class="text-4xl mb-2">💭</div>
                            <p>No comments yet. Be the first to comment!</p>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </main>
</div>

<script>
// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme');

if (!currentTheme) {
    currentTheme = prefersDarkScheme.matches ? 'dark' : 'light';
}

document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
});

// Mobile Sidebar Functionality
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const sidebarClose = document.getElementById('sidebar-close');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.classList.toggle('mobile-open');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('mobile-open');
}

if (hamburger) hamburger.addEventListener('click', toggleSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.innerWidth <= 768) {
        closeSidebar();
    }
});

// Toast notification auto-hide
setTimeout(() => {
    const toasts = document.querySelectorAll('.toast');
    toasts.forEach(toast => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    });
}, 5000);

// Reply functionality
document.addEventListener('click', function(e) {
    // Handle reply button click
    if (e.target.closest('.reply-btn')) {
        const btn = e.target.closest('.reply-btn');
        const commentId = btn.dataset.commentId;
        const commenterName = btn.dataset.commenterName;
        
        // Set up reply
        document.getElementById('parentId').value = commentId;
        document.getElementById('replyingToName').textContent = `Replying to ${commenterName}`;
        document.getElementById('replyingTo').style.display = 'block';
        document.getElementById('commentFormLabel').textContent = 'Write your reply:';
        document.getElementById('commentText').placeholder = `Reply to ${commenterName}...`;
        document.getElementById('commentText').focus();
        
        // Scroll to comment form
        document.getElementById('mainCommentForm').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Handle cancel reply
    if (e.target.id === 'cancelReply' || e.target.closest('#cancelReply')) {
        cancelReply();
    }
    
    // Handle show replies button
    if (e.target.closest('.show-replies-btn')) {
        const btn = e.target.closest('.show-replies-btn');
        const commentId = btn.dataset.commentId;
        const repliesDiv = document.getElementById(`replies-${commentId}`);
        
        if (repliesDiv.style.display === 'none') {
            repliesDiv.style.display = 'block';
            btn.textContent = '👁️ Hide replies';
        } else {
            repliesDiv.style.display = 'none';
            btn.textContent = `👁️ Show ${repliesDiv.children.length} replies`;
        }
    }
});

function cancelReply() {
    document.getElementById('parentId').value = '';
    document.getElementById('replyingTo').style.display = 'none';
    document.getElementById('commentFormLabel').textContent = 'Add your comment:';
    document.getElementById('commentText').placeholder = 'Share your thoughts about this research...';
}

// FIXED: Main comment form submission
document.getElementById('mainCommentForm').addEventListener('submit', function(e) {
    // Only prevent default if we're doing AJAX
    // For regular comments and replies, let the form submit normally
    const commentText = document.getElementById('commentText').value.trim();
    
    if (!commentText) {
        e.preventDefault();
        showToast('Please enter a comment', 'error');
        return;
    }
    
    // The form will submit normally to the PHP handler
    // No need for AJAX since we're submitting to the same page
});

// AJAX Comment Reactions
document.querySelectorAll('.like-btn, .dislike-btn').forEach(button => {
    button.addEventListener('click', async function() {
        const commentId = this.dataset.commentId;
        const reactionType = this.classList.contains('like-btn') ? 'like' : 'dislike';
        const commentItem = this.closest('.comment-item');
        
        try {
            const response = await fetch('ajax_react_comment.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: `comment_id=${commentId}&reaction_type=${reactionType}`
            });
            
            const data = await response.json();
            
            if (data.status === 'success') {
                // Update counts
                const likeBtn = commentItem.querySelector('.like-btn');
                const dislikeBtn = commentItem.querySelector('.dislike-btn');
                const likeCount = commentItem.querySelector('.like-count');
                const dislikeCount = commentItem.querySelector('.dislike-count');
                
                // Update counts
                likeCount.textContent = data.likes || 0;
                dislikeCount.textContent = data.dislikes || 0;
                
                // Update button states
                if (data.user_reaction === 'like') {
                    likeBtn.classList.add('liked');
                    dislikeBtn.classList.remove('disliked');
                } else if (data.user_reaction === 'dislike') {
                    dislikeBtn.classList.add('disliked');
                    likeBtn.classList.remove('liked');
                } else {
                    likeBtn.classList.remove('liked');
                    dislikeBtn.classList.remove('disliked');
                }
                
                // Add visual feedback
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            } else {
                showToast(data.message || 'Failed to react', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showToast('Network error. Please try again.', 'error');
        }
    });
});

// Show toast function
function showToast(message, type = 'success') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => {
        if (toast.id !== 'successToast' && toast.id !== 'errorToast') {
            toast.remove();
        }
    });
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = type === 'success' ? '✅ ' : '❌ ';
    toast.textContent += message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Confirm comment deletion
document.querySelectorAll('.delete-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!confirm('Are you sure you want to delete this comment?')) {
            e.preventDefault();
            return false;
        }
        return true;
    });
});

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Auto-hide toasts on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const toasts = document.querySelectorAll('.toast');
        toasts.forEach(toast => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        });
    }, 5000);
});
</script>
</body>
</html>
<?php ob_end_flush(); ?>