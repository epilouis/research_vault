<?php
session_start();
require_once 'includes/db.php';

// ====== EMBEDDED FEEDBACK FUNCTIONS ======
if (!function_exists('has_user_reviewed')) {
    function has_user_reviewed($user_id) {
        global $conn;
        $stmt = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        return $result->num_rows > 0;
    }

    function submit_website_review($user_id, $data) {
        global $conn;
        $overall = (int)$data['overall'];
        $navigation = (int)$data['navigation'];
        $search = (int)$data['search'];
        $performance = (int)$data['performance'];
        $design = (int)$data['design'];
        $recommendation = isset($data['recommendation']) ? (int)$data['recommendation'] : null;
        $feedback = trim($data['feedback'] ?? '');

        if ($overall < 1 || $overall > 5 || $navigation < 1 || $navigation > 5 || 
            $search < 1 || $search > 5 || $performance < 1 || $performance > 5 || 
            $design < 1 || $design > 5) {
            return ['success' => false, 'message' => 'All ratings must be between 1 and 5.'];
        }

        $existing = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
        $existing->bind_param("i", $user_id);
        $existing->execute();
        $existing_result = $existing->get_result();

        if ($existing_result->num_rows > 0) {
            $row = $existing_result->fetch_assoc();
            $stmt = $conn->prepare("UPDATE website_reviews SET 
                overall_rating = ?, navigation_rating = ?, search_rating = ?, 
                performance_rating = ?, design_rating = ?, recommendation = ?, feedback = ? 
                WHERE id = ?");
            $stmt->bind_param("iiiiiisi", $overall, $navigation, $search, $performance, $design, $recommendation, $feedback, $row['id']);
            $stmt->execute();
            $success = $stmt->affected_rows >= 0;
            $msg = $success ? 'Your feedback has been updated. Thank you!' : 'No changes were made.';
        } else {
            $stmt = $conn->prepare("INSERT INTO website_reviews 
                (user_id, overall_rating, navigation_rating, search_rating, performance_rating, design_rating, recommendation, feedback) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("iiiiiiis", $user_id, $overall, $navigation, $search, $performance, $design, $recommendation, $feedback);
            $stmt->execute();
            $success = $stmt->affected_rows > 0;
            $msg = $success ? 'Thank you for your feedback!' : 'Failed to save feedback.';
        }
        return ['success' => $success, 'message' => $msg];
    }
}

// ====== CHECK LOGIN ======
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$uid = $_SESSION['user_id'];
$show_feedback_modal = false;

// ====== DEBUG: See current counters ======
// Uncomment the lines below to see session values (remove after testing)
// error_log("Views: " . ($_SESSION['research_views'] ?? 0));
// error_log("Downloads: " . ($_SESSION['research_downloads'] ?? 0));

// ====== TRIGGER LOGIC ======
if (!has_user_reviewed($uid)) {
    if (!isset($_SESSION['feedback_maybe_later']) || $_SESSION['feedback_maybe_later'] < time() - 30*24*3600) {
        $viewCount = $_SESSION['research_views'] ?? 0;
        $downloadCount = $_SESSION['research_downloads'] ?? 0;
        $sessionStart = $_SESSION['login_time'] ?? time();
        $sessionDuration = time() - $sessionStart;
        if ($viewCount >= 5 || $downloadCount >= 1 || $sessionDuration > 300) {
            $show_feedback_modal = true;
        }
    }
}

// ====== HANDLE POST ACTIONS ======
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    if ($action === 'maybe_later') {
        $_SESSION['feedback_maybe_later'] = time();
        session_destroy();
        header('Location: login.php');
        exit;
    }
    if ($action === 'submit') {
        $data = [
            'overall' => (int)($_POST['overall'] ?? 0),
            'navigation' => (int)($_POST['navigation'] ?? 0),
            'search' => (int)($_POST['search'] ?? 0),
            'performance' => (int)($_POST['performance'] ?? 0),
            'design' => (int)($_POST['design'] ?? 0),
            'recommendation' => isset($_POST['recommendation']) ? (int)$_POST['recommendation'] : null,
            'feedback' => trim($_POST['feedback'] ?? '')
        ];
        submit_website_review($uid, $data);
        session_destroy();
        header('Location: login.php');
        exit;
    }
}

// ====== IF NO MODAL, LOGOUT IMMEDIATELY ======
if (!$show_feedback_modal) {
    session_destroy();
    header('Location: login.php');
    exit;
}

// ====== DISPLAY FEEDBACK FORM ======
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Logout – ResearchVault</title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <style>
        /* (Same styles as before – keep them) */
        :root {
            --bg-color: #f3f4f6;
            --card-bg: #ffffff;
            --text-primary: #1f2937;
            --text-secondary: #6b7280;
            --border-color: #e5e7eb;
            --primary-purple: #7C3AED;
            --accent-yellow: #FBBF24;
        }
        [data-theme="dark"] {
            --bg-color: #0F172A;
            --card-bg: #1E293B;
            --text-primary: #F8FAFC;
            --text-secondary: #CBD5E1;
            --border-color: #374151;
        }
        body {
            background: var(--bg-color);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 1rem;
        }
        .glass-card {
            background: var(--card-bg);
            border-radius: 12px;
            border: 1px solid var(--border-color);
            padding: 1.5rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            max-width: 600px;
            width: 100%;
        }
        .star-rating .star {
            cursor: pointer;
            font-size: 2rem;
            transition: color 0.2s;
        }
        .star-rating .star:hover {
            transform: scale(1.2);
        }
        .form-input {
            width: 100%;
            padding: 0.75rem;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: var(--card-bg);
            color: var(--text-primary);
        }
        .btn-gradient {
            background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
        }
        .btn-gradient:hover { opacity: 0.9; }
        .btn-secondary {
            background: transparent;
            border: 1px solid var(--border-color);
            color: var(--text-secondary);
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-weight: 500;
            cursor: pointer;
        }
        .btn-secondary:hover { background: var(--border-color); }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
<body>
    <div class="glass-card">
        <h2 class="text-2xl font-bold mb-4">Before You Go...</h2>
        <p class="text-gray-600 dark:text-gray-300 mb-6">We'd love your feedback on Research Vault. It only takes a moment.</p>

        <form method="POST">
            <input type="hidden" name="action" value="submit">

            <!-- Overall Rating -->
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Overall Website Rating</label>
                <div class="flex gap-1 text-3xl star-rating" data-target="overall">
                    <span class="star" data-value="1">☆</span>
                    <span class="star" data-value="2">☆</span>
                    <span class="star" data-value="3">☆</span>
                    <span class="star" data-value="4">☆</span>
                    <span class="star" data-value="5">☆</span>
                </div>
                <input type="hidden" name="overall" value="0" required>
            </div>

            <!-- Category Ratings -->
            <div class="grid grid-cols-2 gap-3 mb-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Navigation</label>
                    <div class="flex gap-1 text-xl star-rating" data-target="navigation">
                        <span class="star" data-value="1">☆</span>
                        <span class="star" data-value="2">☆</span>
                        <span class="star" data-value="3">☆</span>
                        <span class="star" data-value="4">☆</span>
                        <span class="star" data-value="5">☆</span>
                    </div>
                    <input type="hidden" name="navigation" value="0" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Search</label>
                    <div class="flex gap-1 text-xl star-rating" data-target="search">
                        <span class="star" data-value="1">☆</span>
                        <span class="star" data-value="2">☆</span>
                        <span class="star" data-value="3">☆</span>
                        <span class="star" data-value="4">☆</span>
                        <span class="star" data-value="5">☆</span>
                    </div>
                    <input type="hidden" name="search" value="0" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Performance</label>
                    <div class="flex gap-1 text-xl star-rating" data-target="performance">
                        <span class="star" data-value="1">☆</span>
                        <span class="star" data-value="2">☆</span>
                        <span class="star" data-value="3">☆</span>
                        <span class="star" data-value="4">☆</span>
                        <span class="star" data-value="5">☆</span>
                    </div>
                    <input type="hidden" name="performance" value="0" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Design</label>
                    <div class="flex gap-1 text-xl star-rating" data-target="design">
                        <span class="star" data-value="1">☆</span>
                        <span class="star" data-value="2">☆</span>
                        <span class="star" data-value="3">☆</span>
                        <span class="star" data-value="4">☆</span>
                        <span class="star" data-value="5">☆</span>
                    </div>
                    <input type="hidden" name="design" value="0" required>
                </div>
            </div>

            <!-- Recommendation -->
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Would you recommend Research Vault?</label>
                <div class="flex gap-4">
                    <label><input type="radio" name="recommendation" value="1"> Yes</label>
                    <label><input type="radio" name="recommendation" value="0"> No</label>
                </div>
            </div>

            <!-- Feedback text -->
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Any additional feedback?</label>
                <textarea name="feedback" rows="2" class="form-input" placeholder="Tell us how we can improve..."></textarea>
            </div>

            <!-- Buttons -->
            <div class="flex justify-end gap-3">
                <button type="submit" name="action" value="maybe_later" class="btn-secondary">Maybe Later</button>
                <button type="submit" class="btn-gradient">Submit & Logout</button>
            </div>
        </form>
    </div>

    <script>
        // Star rating logic (same as before)
        document.querySelectorAll('.star-rating').forEach(function(container) {
            const stars = container.querySelectorAll('.star');
            const targetInput = container.closest('.star-rating').parentElement.querySelector('input[type="hidden"]');
            let currentValue = 0;

            function setRating(value) {
                currentValue = value;
                targetInput.value = value;
                stars.forEach(function(star, index) {
                    const val = index + 1;
                    star.textContent = val <= value ? '★' : '☆';
                    star.style.color = val <= value ? '#FBBF24' : '#D1D5DB';
                });
            }

            stars.forEach(function(star) {
                star.addEventListener('click', function() {
                    setRating(parseInt(this.dataset.value));
                });
                star.addEventListener('mouseover', function() {
                    const val = parseInt(this.dataset.value);
                    stars.forEach(function(s, idx) {
                        const v = idx + 1;
                        s.textContent = v <= val ? '★' : '☆';
                        s.style.color = v <= val ? '#FBBF24' : '#D1D5DB';
                    });
                });
                star.addEventListener('mouseout', function() {
                    setRating(currentValue);
                });
            });
        });

        // Validate before submit
        document.querySelector('form').addEventListener('submit', function(e) {
            const overall = parseInt(this.querySelector('input[name="overall"]').value);
            const nav = parseInt(this.querySelector('input[name="navigation"]').value);
            const search = parseInt(this.querySelector('input[name="search"]').value);
            const perf = parseInt(this.querySelector('input[name="performance"]').value);
            const design = parseInt(this.querySelector('input[name="design"]').value);
            if (overall === 0 || nav === 0 || search === 0 || perf === 0 || design === 0) {
                alert('Please rate all categories before submitting.');
                e.preventDefault();
            }
        });
    </script>
</body>
</html>