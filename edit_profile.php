<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

$pageTitle = 'Edit Profile';

// Handle edit profile submission
$errors = [];
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();
    // Validate name fields
    $first_name = trim($_POST['first_name'] ?? '');
    $middle_name = trim($_POST['middle_name'] ?? '');
    $last_name = trim($_POST['last_name'] ?? '');
    
    if (empty($first_name)) {
        $errors[] = 'First name is required';
    } else if (strlen($first_name) < 2 || strlen($first_name) > 100) {
        $errors[] = 'First name must be between 2 and 100 characters';
    }
    
    if (!empty($middle_name) && (strlen($middle_name) > 100)) {
        $errors[] = 'Middle name must be less than 100 characters';
    }
    
    if (empty($last_name)) {
        $errors[] = 'Last name is required';
    } else if (strlen($last_name) < 2 || strlen($last_name) > 100) {
        $errors[] = 'Last name must be between 2 and 100 characters';
    }
    
    // Handle password if provided
    $new_password = $_POST['password'] ?? '';
    $current_password = $_POST['current_password'] ?? '';
    $hashed_password = $user['password_hash'];
    
    if (!empty($new_password)) {
        if (!password_verify($current_password, $user['password_hash'])) {
            $errors[] = 'Current password is incorrect';
        } elseif (strlen($new_password) < 8) {
            $errors[] = 'New password must be at least 8 characters';
        } else {
            $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
        }
    }
    
    // Handle profile picture
    $new_profile_pic = $user['profile_pic'];
    $remove_pfp = !empty($_POST['remove_pfp']);
    
    // Make sure $uploads_dir is defined (add this if missing)
    if (!isset($uploads_dir)) {
        $uploads_dir = 'uploads/';
    }
    
    // REMOVE CURRENT PROFILE PIC
    if ($remove_pfp && $user['profile_pic'] !== 'default.png') {
        $old_pic_path = $uploads_dir . $user['profile_pic'];
        if (file_exists($old_pic_path)) {
            unlink($old_pic_path);
        }
        $new_profile_pic = 'default.png';
    }
    
    // UPLOAD NEW PROFILE PIC
    if (isset($_FILES['profile_pic']) && $_FILES['profile_pic']['error'] === UPLOAD_ERR_OK) {
        $file_size = $_FILES['profile_pic']['size'];
        $max_size = 5 * 1024 * 1024;
        $safe_ext = rv_safe_image_extension($_FILES['profile_pic']['tmp_name']);
        
        if ($safe_ext === null) {
            $errors[] = 'Only valid JPG, PNG, GIF, or WebP images are allowed';
        } elseif ($file_size > $max_size) {
            $errors[] = 'File size must be less than 5MB';
        } else {
            $new_filename = 'profile_' . $user_id . '_' . bin2hex(random_bytes(8)) . '.' . $safe_ext;
            $upload_path = $uploads_dir . $new_filename;
            
            // remove old pic if not default
            if ($user['profile_pic'] !== 'default.png') {
                $old_pic_path = $uploads_dir . $user['profile_pic'];
                if (file_exists($old_pic_path)) unlink($old_pic_path);
            }
            
            if (move_uploaded_file($_FILES['profile_pic']['tmp_name'], $upload_path)) {
                $new_profile_pic = $new_filename;
            } else {
                $errors[] = 'Failed to upload profile picture. Make sure uploads/ is writable.';
            }
        }
    }
    
    // SAVE CHANGES TO DATABASE
    if (empty($errors)) {
        $stmt = $conn->prepare("UPDATE users SET first_name = ?, middle_name = ?, last_name = ?, password_hash = ?, profile_pic = ? WHERE id = ?");
        $stmt->bind_param("sssssi", $first_name, $middle_name, $last_name, $hashed_password, $new_profile_pic, $user_id);
        if ($stmt->execute()) {
            // Update session with full name (combine first, middle, last)
            $full_name = trim("$first_name " . (!empty($middle_name) ? "$middle_name " : "") . $last_name);
            $_SESSION['name'] = $full_name;
            $_SESSION['profile_pic'] = $new_profile_pic;
            $profilePic = $new_profile_pic;
            $current_pfp = $new_profile_pic;
            $success = true;
        } else {
            $errors[] = 'Database update failed: ' . $stmt->error;
        }
        $stmt->close();
    }
}

require_once 'includes/header.php';
require_once 'includes/sidebar.php';
?>

<!-- Right Panel -->
<main class="right-panel" id="main-content">
    <div class="edit-profile-container">
        <div class="edit-profile-card hover-lift">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold gradient-text">✨ Edit Profile</h2>
                <a href="dashboard.php" class="btn-gradient no-underline">
                    ← Back to Dashboard
                </a>
            </div>
            
            <?php if ($success): ?>
            <div class="alert alert-success mb-6">
                ✅ Profile updated successfully!
            </div>
            <?php endif; ?>
            
            <?php if (!empty($errors)): ?>
            <div class="alert alert-error mb-6">
                <strong>⚠️ Error:</strong>
                <?php foreach ($errors as $error): ?>
                    <div><?php echo htmlspecialchars($error); ?></div>
                <?php endforeach; ?>
            </div>
            <?php endif; ?>
            
            <div class="preview-container">
                <div class="flex items-center gap-6">
                    <img src="<?php echo $user['profile_pic'] ? htmlspecialchars($uploads_dir . $user['profile_pic']) : 'uploads/default.png'; ?>" 
                         class="preview-image">
                    <div>
                        <?php
                        // Display full name from database fields
                        $full_name = trim($user['first_name'] . ' ' . (!empty($user['middle_name']) ? $user['middle_name'] . ' ' : '') . $user['last_name']);
                        ?>
                        <h4 class="font-bold text-lg"><?php echo htmlspecialchars($full_name); ?></h4>
                        <p class="text-sm"><?php echo htmlspecialchars($user['email']); ?></p>
                        <p class="text-xs mt-1">Role: <?php echo htmlspecialchars(ucfirst($user['role'])); ?></p>
                        <?php if (!empty($user['lrn'])): ?>
                        <p class="text-xs mt-1">LRN: <?php echo htmlspecialchars($user['lrn']); ?></p>
                        <?php endif; ?>
                        <?php if (!empty($user['strand'])): ?>
                        <p class="text-xs mt-1">Strand: <?php echo htmlspecialchars($user['strand']); ?></p>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
            
            <form method="POST" enctype="multipart/form-data" id="editProfileForm" class="space-y-4">
                <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8'); ?>">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="form-group">
                        <label class="form-label">
                            <span>👤</span>
                            <span>First Name *</span>
                        </label>
                        <input type="text" name="first_name" value="<?php echo htmlspecialchars($user['first_name'] ?? ''); ?>" 
                               class="form-input" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">
                            <span>👤</span>
                            <span>Middle Name</span>
                        </label>
                        <input type="text" name="middle_name" value="<?php echo htmlspecialchars($user['middle_name'] ?? ''); ?>" 
                               class="form-input">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">
                            <span>👤</span>
                            <span>Last Name *</span>
                        </label>
                        <input type="text" name="last_name" value="<?php echo htmlspecialchars($user['last_name'] ?? ''); ?>" 
                               class="form-input" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label class="form-label">
                        <span>📧</span>
                        <span>Email (cannot be changed)</span>
                    </label>
                    <input type="email" value="<?php echo htmlspecialchars($user['email']); ?>" 
                           class="form-input" disabled readonly style="opacity: 0.7; cursor: not-allowed;">
                    <p class="text-xs mt-1">Contact administrator to change email</p>
                </div>
                
                <?php if (!empty($user['lrn'])): ?>
                <div class="form-group">
                    <label class="form-label">
                        <span>🏫</span>
                        <span>LRN (cannot be changed)</span>
                    </label>
                    <input type="text" value="<?php echo htmlspecialchars($user['lrn']); ?>" 
                           class="form-input" disabled readonly style="opacity: 0.7; cursor: not-allowed;">
                </div>
                <?php endif; ?>
                
                <?php if (!empty($user['strand'])): ?>
                <div class="form-group">
                    <label class="form-label">
                        <span>📚</span>
                        <span>Strand (cannot be changed)</span>
                    </label>
                    <input type="text" value="<?php echo htmlspecialchars($user['strand']); ?>" 
                           class="form-input" disabled readonly style="opacity: 0.7; cursor: not-allowed;">
                </div>
                <?php endif; ?>
                
                <div class="form-group">
                    <label class="form-label">
                        <span>🔐</span>
                        <span>Current Password</span>
                    </label>
                    <input type="password" name="current_password" class="form-input"
                           placeholder="Required only when changing password" autocomplete="current-password">
                </div>

                <div class="form-group">
                    <label class="form-label">
                        <span>🔑</span>
                        <span>New Password</span>
                    </label>
                    <input type="password" name="password" class="form-input" 
                           placeholder="Leave blank to keep current password" minlength="8" autocomplete="new-password">
                    <p class="text-xs mt-1">Min. 8 characters</p>
                </div>
                
                <div class="form-group">
                    <label class="form-label">
                        <span>🖼️</span>
                        <span>Profile Picture</span>
                    </label>
                    <input type="file" name="profile_pic" accept="image/*" class="form-input file-input">
                    <p class="text-xs mt-1">JPG, PNG, GIF (Max: 5MB)</p>
                </div>
                
                <?php if ($user['profile_pic'] && $user['profile_pic'] !== 'default.png'): ?>
                <div class="p-3 border rounded-lg" style="background: var(--hover-color); border-color: var(--border-color);">
                    <label class="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="remove_pfp" class="h-4 w-4">
                        <span class="text-sm">🗑️ Remove current profile picture</span>
                    </label>
                </div>
                <?php endif; ?>
                
                <div class="flex gap-4">
                    <button type="submit" class="submit-btn">
                        💾 Save Changes
                    </button>
                    <a href="dashboard.php" class="btn-secondary no-underline text-center">
                        Cancel
                    </a>
                </div>
            </form>
        </div>
    </div>
</main>
</div>


<script>
// Theme Toggle Functionality with system preference
const themeToggle = document.getElementById('themeToggle');
// Check for saved theme or system preference
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme');

// If no theme stored, use system preference
if (!currentTheme) {
    currentTheme = prefersDarkScheme.matches ? 'dark' : 'light';
}

// Set initial theme
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
    
    // Update chart colors if chart exists
    updateChartTheme();
    
    // Force text color updates
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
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

// Event Listeners for Mobile Sidebar
if (hamburger) hamburger.addEventListener('click', toggleSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
}

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) closeSidebar();
});

// Close all modals
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('open'));
    document.body.style.overflow = 'auto';
}

// Loading functions
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-2000';
    loader.innerHTML = '<div class="loading-spinner" style="width: 50px; height: 50px;"></div>';
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('page-loader');
    if (loader) loader.remove();
}

// Toast notification function
function showToast(message, type = 'error') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'error' ? '❌' : '✅'} ${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Touch events for mobile
if ('ontouchstart' in window) {
    // Make teacher cards touch-friendly
    document.querySelectorAll('.teacher-card').forEach(card => {
        card.style.cursor = 'pointer';
        
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
    
    // Prevent zoom on input focus
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('focus', () => {
            input.style.fontSize = '16px';
        });
    });
}

// Force text color updates on load
document.addEventListener('DOMContentLoaded', function() {
    // Apply text colors
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
    
    // Initialize tooltips
    const tooltips = document.querySelectorAll('[title]');
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', function(e) {
            // Optional: Add custom tooltip implementation if needed
        });
    });
});

// Update chart theme - empty function for compatibility since no chart on edit page
function updateChartTheme() {
    // No chart on edit profile page, but keep for compatibility
}

// Close modals when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal(this.id);
    });
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768) closeSidebar();
        document.querySelectorAll('.modal.open').forEach(modal => closeModal(modal.id));
    }
});

// Open modals when clicking buttons (for consistency)
document.getElementById('openUploadModal')?.addEventListener('click', function(e) {
    e.preventDefault();
    openModal('uploadModal');
    if (window.innerWidth <= 768) closeSidebar();
});

document.getElementById('openAdminModal')?.addEventListener('click', function(e) {
    e.preventDefault();
    openModal('adminModal');
    if (window.innerWidth <= 768) closeSidebar();
});

document.getElementById('openAllResearchesModal')?.addEventListener('click', function(e) {
    e.preventDefault();
    openModal('allResearchesModal');
    if (window.innerWidth <= 768) closeSidebar();
});

document.getElementById('openCreateAdminModal')?.addEventListener('click', function(e) {
    e.preventDefault();
    openModal('createAdminModal');
    if (window.innerWidth <= 768) closeSidebar();
});
</script>
</body>
</html>