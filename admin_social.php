<?php
include 'includes/db.php';
session_start();

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || !isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

$admin_id = $_SESSION['user_id'];
$message = "";
$error = "";

// Handle form submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (isset($_POST['add_social'])) {
        $platform = trim($_POST['platform'] ?? '');
        $url = trim($_POST['url'] ?? '');
        $icon_class = trim($_POST['icon_class'] ?? 'fas fa-link');
        $display_text = trim($_POST['display_text'] ?? '');
        $display_order = intval($_POST['display_order'] ?? 0);
        
        if (empty($platform) || empty($url) || empty($display_text)) {
            $error = "⚠️ Platform, URL, and Display Text are required.";
        } else {
            // Check if table exists, create if not
            $table_check = $conn->query("SHOW TABLES LIKE 'admin_social_links'");
            if ($table_check->num_rows === 0) {
                // Create table
                $create_table = "
                CREATE TABLE admin_social_links (
                    id INT PRIMARY KEY AUTO_INCREMENT,
                    admin_id INT NOT NULL,
                    platform VARCHAR(50) NOT NULL,
                    url VARCHAR(255) NOT NULL,
                    icon_class VARCHAR(100) DEFAULT 'fas fa-link',
                    display_text VARCHAR(100) NOT NULL,
                    display_order INT DEFAULT 0,
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    INDEX idx_admin_id (admin_id)
                )";
                $conn->query($create_table);
            }
            
            // Insert new social link
            $sql = "INSERT INTO admin_social_links (admin_id, platform, url, icon_class, display_text, display_order) 
                    VALUES (?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("issssi", $admin_id, $platform, $url, $icon_class, $display_text, $display_order);
            
            if ($stmt->execute()) {
                $message = "✅ Social media link added successfully!";
            } else {
                $error = "❌ Failed to add social link: " . $stmt->error;
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['delete_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        
        if ($social_id > 0) {
            $sql = "DELETE FROM admin_social_links WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ii", $social_id, $admin_id);
            
            if ($stmt->execute()) {
                $message = "✅ Social link deleted successfully!";
            } else {
                $error = "❌ Failed to delete social link.";
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['toggle_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        
        if ($social_id > 0) {
            // Get current status
            $sql = "SELECT is_active FROM admin_social_links WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ii", $social_id, $admin_id);
            $stmt->execute();
            $result = $stmt->get_result();
            
            if ($result->num_rows > 0) {
                $row = $result->fetch_assoc();
                $new_status = $row['is_active'] ? 0 : 1;
                
                // Update status
                $update_sql = "UPDATE admin_social_links SET is_active = ? WHERE id = ? AND admin_id = ?";
                $update_stmt = $conn->prepare($update_sql);
                $update_stmt->bind_param("iii", $new_status, $social_id, $admin_id);
                
                if ($update_stmt->execute()) {
                    $message = "✅ Social link status updated!";
                } else {
                    $error = "❌ Failed to update status.";
                }
                $update_stmt->close();
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['edit_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        $platform = trim($_POST['platform'] ?? '');
        $url = trim($_POST['url'] ?? '');
        $icon_class = trim($_POST['icon_class'] ?? 'fas fa-link');
        $display_text = trim($_POST['display_text'] ?? '');
        $display_order = intval($_POST['display_order'] ?? 0);
        
        if ($social_id > 0 && !empty($platform) && !empty($url) && !empty($display_text)) {
            $sql = "UPDATE admin_social_links 
                    SET platform = ?, url = ?, icon_class = ?, display_text = ?, display_order = ?
                    WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ssssiii", $platform, $url, $icon_class, $display_text, $display_order, $social_id, $admin_id);
            
            if ($stmt->execute()) {
                $message = "✅ Social link updated successfully!";
            } else {
                $error = "❌ Failed to update social link.";
            }
            $stmt->close();
        }
    }
}

// Get existing social links
$social_links = [];
$table_check = $conn->query("SHOW TABLES LIKE 'admin_social_links'");

if ($table_check && $table_check->num_rows > 0) {
    $sql = "SELECT * FROM admin_social_links WHERE admin_id = ? ORDER BY display_order, platform";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $admin_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    while ($row = $result->fetch_assoc()) {
        $social_links[] = $row;
    }
    $stmt->close();
}
$table_check->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Manage Social Links</title>
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<style>
:root {
    --primary-purple: #8B5CF6;
    --vibrant-yellow: #FBBF24;
    --dark-bg: #0F0F1F;
}

body {
    background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a2e 100%);
    min-height: 100vh;
    font-family: 'Inter', sans-serif;
    color: white;
    padding: 20px;
}

.glass-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 1rem;
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.message {
    padding: 1rem;
    border-radius: 0.75rem;
    margin-bottom: 1.5rem;
    font-weight: 500;
}

.success {
    background: rgba(74, 222, 128, 0.1);
    border: 1px solid rgba(74, 222, 128, 0.3);
    color: #4ade80;
}

.error {
    background: rgba(248, 113, 113, 0.1);
    border: 1px solid rgba(248, 113, 113, 0.3);
    color: #f87171;
}

.section-title {
    color: var(--vibrant-yellow);
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    font-weight: 600;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.form-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 0.875rem;
    padding: 1.5rem;
}

.form-group {
    margin-bottom: 1rem;
}

.form-label {
    display: block;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
    font-weight: 500;
}

.form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 0.625rem;
    color: white;
    font-size: 0.95rem;
    transition: all 0.2s ease;
}

.form-input:focus {
    outline: none;
    border-color: var(--vibrant-yellow);
    box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.1);
}

.btn {
    padding: 0.75rem 1.5rem;
    border-radius: 0.625rem;
    font-weight: 600;
    font-size: 0.95rem;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.btn-primary {
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    color: white;
}

.btn-primary:hover {
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
    transform: translateY(-2px);
}

.btn-secondary {
    background: rgba(139, 92, 246, 0.15);
    color: white;
    border: 1px solid rgba(139, 92, 246, 0.3);
}

.btn-secondary:hover {
    background: rgba(139, 92, 246, 0.25);
    border-color: var(--vibrant-yellow);
}

.btn-danger {
    background: rgba(248, 113, 113, 0.15);
    color: #f87171;
    border: 1px solid rgba(248, 113, 113, 0.3);
}

.btn-danger:hover {
    background: rgba(248, 113, 113, 0.25);
    border-color: #f87171;
}

.social-table {
    width: 100%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 0.875rem;
    overflow: hidden;
}

.social-table th {
    background: rgba(139, 92, 246, 0.1);
    color: var(--vibrant-yellow);
    font-weight: 600;
    padding: 1rem;
    text-align: left;
    font-size: 0.9rem;
}

.social-table td {
    padding: 1rem;
    border-top: 1px solid rgba(139, 92, 246, 0.1);
    font-size: 0.9rem;
}

.social-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(139, 92, 246, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}

.status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.75rem;
    border-radius: 2rem;
    font-size: 0.8rem;
    font-weight: 500;
}

.status-active {
    background: rgba(74, 222, 128, 0.15);
    color: #4ade80;
    border: 1px solid rgba(74, 222, 128, 0.3);
}

.status-inactive {
    background: rgba(251, 191, 36, 0.15);
    color: var(--vibrant-yellow);
    border: 1px solid rgba(251, 191, 36, 0.3);
}

.action-buttons {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.preview-card {
    background: rgba(139, 92, 246, 0.05);
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 0.875rem;
    padding: 1.5rem;
    margin-top: 1rem;
}

.preview-card h3 {
    color: var(--vibrant-yellow);
    font-size: 1rem;
    margin-bottom: 1rem;
}

.preview-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
}

.preview-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 0.625rem;
}

@media (max-width: 768px) {
    .glass-card {
        padding: 1.25rem;
    }
    
    .form-grid {
        grid-template-columns: 1fr;
    }
    
    .social-table {
        display: block;
        overflow-x: auto;
    }
    
    .action-buttons {
        flex-direction: column;
        gap: 0.5rem;
    }
}
</style>
</head>
<body>

<div class="glass-card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
        <div>
            <h1 class="section-title">Manage Social Media Links</h1>
            <p style="color: rgba(255, 255, 255, 0.6); font-size: 0.9rem;">
                Add, edit, or remove your social media links that appear on the contact page.
            </p>
        </div>
        <a href="contact_admin.php" class="btn btn-secondary">
            <i class="fas fa-eye"></i> View Contact Page
        </a>
    </div>

    <?php if (!empty($message)): ?>
        <div class="message success"><?php echo htmlspecialchars($message); ?></div>
    <?php endif; ?>

    <?php if (!empty($error)): ?>
        <div class="message error"><?php echo htmlspecialchars($error); ?></div>
    <?php endif; ?>

    <!-- Add Social Link Form -->
    <div class="form-grid">
        <div class="form-card">
            <h2 style="color: var(--vibrant-yellow); font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;">
                <i class="fas fa-plus-circle"></i> Add New Social Link
            </h2>
            
            <form method="POST">
                <div class="form-group">
                    <label class="form-label">Platform Name</label>
                    <input type="text" name="platform" class="form-input" placeholder="e.g., Facebook, Twitter, Instagram" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">URL</label>
                    <input type="url" name="url" class="form-input" placeholder="https://..." required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Display Text</label>
                    <input type="text" name="display_text" class="form-input" placeholder="e.g., Follow on Facebook" required>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Icon Class (FontAwesome)</label>
                    <input type="text" name="icon_class" class="form-input" placeholder="e.g., fab fa-facebook-f" value="fab fa-facebook-f">
                    <small style="color: rgba(255, 255, 255, 0.5); font-size: 0.8rem; margin-top: 0.25rem; display: block;">
                        Use FontAwesome classes. Examples: fab fa-facebook-f, fab fa-twitter, fas fa-envelope
                    </small>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Display Order</label>
                    <input type="number" name="display_order" class="form-input" value="0" min="0">
                </div>
                
                <button type="submit" name="add_social" class="btn btn-primary" style="width: 100%;">
                    <i class="fas fa-plus"></i> Add Social Link
                </button>
            </form>
        </div>

        <!-- Quick Add Templates -->
        <div class="form-card">
            <h2 style="color: var(--vibrant-yellow); font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;">
                <i class="fas fa-bolt"></i> Quick Add Templates
            </h2>
            
            <div style="display: grid; gap: 0.75rem;">
                <?php
                $templates = [
                    [
                        'platform' => 'Facebook',
                        'url' => 'https://facebook.com/',
                        'icon_class' => 'fab fa-facebook-f',
                        'display_text' => 'Follow on Facebook'
                    ],
                    [
                        'platform' => 'Twitter',
                        'url' => 'https://twitter.com/',
                        'icon_class' => 'fab fa-twitter',
                        'display_text' => 'Follow on Twitter'
                    ],
                    [
                        'platform' => 'Instagram',
                        'url' => 'https://instagram.com/',
                        'icon_class' => 'fab fa-instagram',
                        'display_text' => 'Follow on Instagram'
                    ],
                    [
                        'platform' => 'Email',
                        'url' => 'mailto:',
                        'icon_class' => 'fas fa-envelope',
                        'display_text' => 'Send Email'
                    ],
                    [
                        'platform' => 'Phone',
                        'url' => 'tel:',
                        'icon_class' => 'fas fa-phone',
                        'display_text' => 'Call Now'
                    ],
                    [
                        'platform' => 'WhatsApp',
                        'url' => 'https://wa.me/',
                        'icon_class' => 'fab fa-whatsapp',
                        'display_text' => 'Message on WhatsApp'
                    ]
                ];
                
                foreach ($templates as $template):
                ?>
                <form method="POST" style="display: contents;">
                    <input type="hidden" name="platform" value="<?php echo htmlspecialchars($template['platform']); ?>">
                    <input type="hidden" name="url" value="<?php echo htmlspecialchars($template['url']); ?>">
                    <input type="hidden" name="icon_class" value="<?php echo htmlspecialchars($template['icon_class']); ?>">
                    <input type="hidden" name="display_text" value="<?php echo htmlspecialchars($template['display_text']); ?>">
                    <button type="submit" name="add_social" class="btn btn-secondary" style="justify-content: start;">
                        <i class="<?php echo htmlspecialchars($template['icon_class']); ?>"></i>
                        Add <?php echo htmlspecialchars($template['platform']); ?>
                    </button>
                </form>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- Current Social Links -->
    <div style="margin-top: 2rem;">
        <h2 class="section-title">
            <i class="fas fa-list"></i> Current Social Links
            <span style="color: rgba(255, 255, 255, 0.6); font-size: 0.9rem; font-weight: normal;">
                (<?php echo count($social_links); ?> links)
            </span>
        </h2>
        
        <?php if (empty($social_links)): ?>
            <div style="text-align: center; padding: 3rem; background: rgba(255, 255, 255, 0.03); border-radius: 0.875rem;">
                <i class="fas fa-share-alt" style="font-size: 3rem; color: rgba(255, 255, 255, 0.2); margin-bottom: 1rem; display: block;"></i>
                <h3 style="color: rgba(255, 255, 255, 0.6); margin-bottom: 0.5rem;">No social links yet</h3>
                <p style="color: rgba(255, 255, 255, 0.4); font-size: 0.9rem;">
                    Add your first social media link using the form above
                </p>
            </div>
        <?php else: ?>
            <div class="social-table">
                <table style="width: 100%;">
                    <thead>
                        <tr>
                            <th>Platform</th>
                            <th>Icon</th>
                            <th>URL</th>
                            <th>Display Text</th>
                            <th>Order</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($social_links as $link): ?>
                        <tr>
                            <td style="font-weight: 500;"><?php echo htmlspecialchars($link['platform']); ?></td>
                            <td>
                                <div class="social-icon">
                                    <i class="<?php echo htmlspecialchars($link['icon_class']); ?>"></i>
                                </div>
                            </td>
                            <td style="max-width: 200px; word-break: break-all;">
                                <a href="<?php echo htmlspecialchars($link['url']); ?>" target="_blank" style="color: #8B5CF6; text-decoration: none;">
                                    <?php echo htmlspecialchars($link['url']); ?>
                                </a>
                            </td>
                            <td><?php echo htmlspecialchars($link['display_text']); ?></td>
                            <td><?php echo $link['display_order']; ?></td>
                            <td>
                                <form method="POST" style="display: inline;">
                                    <input type="hidden" name="social_id" value="<?php echo $link['id']; ?>">
                                    <button type="submit" name="toggle_social" class="status-badge <?php echo $link['is_active'] ? 'status-active' : 'status-inactive'; ?>">
                                        <i class="fas fa-<?php echo $link['is_active'] ? 'check' : 'times'; ?>-circle"></i>
                                        <?php echo $link['is_active'] ? 'Active' : 'Inactive'; ?>
                                    </button>
                                </form>
                            </td>
                            <td>
                                <div class="action-buttons">
                                    <form method="POST" style="display: inline;">
                                        <input type="hidden" name="social_id" value="<?php echo $link['id']; ?>">
                                        <button type="submit" name="delete_social" class="btn btn-danger" onclick="return confirm('Delete this social link?')">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        <?php endif; ?>
    </div>

    <!-- Preview Section -->
    <div class="preview-card">
        <h3><i class="fas fa-eye"></i> Preview</h3>
        <p style="color: rgba(255, 255, 255, 0.6); font-size: 0.9rem; margin-bottom: 1rem;">
            How your social links will appear on the contact page:
        </p>
        
        <div class="preview-grid">
            <?php foreach ($social_links as $link): ?>
                <?php if ($link['is_active']): ?>
                <div class="preview-item">
                    <div class="social-icon">
                        <i class="<?php echo htmlspecialchars($link['icon_class']); ?>"></i>
                    </div>
                    <div>
                        <div style="font-weight: 500; font-size: 0.9rem;"><?php echo htmlspecialchars($link['platform']); ?></div>
                        <div style="color: rgba(255, 255, 255, 0.6); font-size: 0.8rem;"><?php echo htmlspecialchars($link['display_text']); ?></div>
                    </div>
                </div>
                <?php endif; ?>
            <?php endforeach; ?>
            
            <?php if (empty(array_filter($social_links, fn($link) => $link['is_active']))): ?>
                <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: rgba(255, 255, 255, 0.4);">
                    No active links to preview
                </div>
            <?php endif; ?>
        </div>
    </div>

    <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid rgba(139, 92, 246, 0.2);">
        <div style="display: flex; gap: 1rem; justify-content: space-between;">
            <a href="dashboard.php" class="btn btn-secondary">
                <i class="fas fa-tachometer-alt"></i> Back to Dashboard
            </a>
            
            <div style="color: rgba(255, 255, 255, 0.5); font-size: 0.85rem; text-align: right;">
                <p><i class="fas fa-info-circle"></i> These links will appear on the Contact Administrators page</p>
                <p style="margin-top: 0.25rem;">Last updated: <?php echo date('F j, Y g:i A'); ?></p>
            </div>
        </div>
    </div>
</div>

<script>
// Auto-fill form with template
function fillTemplate(platform, url, iconClass, displayText) {
    document.querySelector('input[name="platform"]').value = platform;
    document.querySelector('input[name="url"]').value = url;
    document.querySelector('input[name="icon_class"]').value = iconClass;
    document.querySelector('input[name="display_text"]').value = displayText;
    document.querySelector('input[name="platform"]').focus();
}

// Confirm before deleting
document.querySelectorAll('button[name="delete_social"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (!confirm('Are you sure you want to delete this social link?')) {
            e.preventDefault();
        }
    });
});

// Add active state to quick template buttons
document.querySelectorAll('.quick-template-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.getAttribute('data-platform');
        const url = this.getAttribute('data-url');
        const icon = this.getAttribute('data-icon');
        const text = this.getAttribute('data-text');
        fillTemplate(platform, url, icon, text);
    });
});

// Quick icon selector
const iconExamples = [
    { class: 'fab fa-facebook-f', name: 'Facebook' },
    { class: 'fab fa-twitter', name: 'Twitter' },
    { class: 'fab fa-instagram', name: 'Instagram' },
    { class: 'fab fa-linkedin-in', name: 'LinkedIn' },
    { class: 'fab fa-youtube', name: 'YouTube' },
    { class: 'fab fa-whatsapp', name: 'WhatsApp' },
    { class: 'fab fa-telegram', name: 'Telegram' },
    { class: 'fab fa-discord', name: 'Discord' },
    { class: 'fab fa-tiktok', name: 'TikTok' },
    { class: 'fab fa-github', name: 'GitHub' },
    { class: 'fas fa-envelope', name: 'Email' },
    { class: 'fas fa-phone', name: 'Phone' },
    { class: 'fas fa-globe', name: 'Website' },
    { class: 'fas fa-map-marker-alt', name: 'Location' }
];

// You can add a dropdown for icon selection if needed
</script>

</body>
</html>