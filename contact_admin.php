<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

// Fetch all administrators from database
$admins = [];

// Get all admin users (adjust role values based on your database)
$admin_sql = "SELECT id, first_name, last_name, email, profile_pic 
              FROM users 
              WHERE role IN ('admin', 'a', 'administrator', '1') 
              ORDER BY first_name";
$admin_result = $conn->query($admin_sql);

if ($admin_result && $admin_result->num_rows > 0) {
    while ($row = $admin_result->fetch_assoc()) {
        $admin_id = $row['id'];
        $row['social_links'] = [];
        $row['responsibility'] = getAdminResponsibility($row['first_name']); // Custom function
        
        // Check if admin_social_links table exists
        $table_check = $conn->query("SHOW TABLES LIKE 'admin_social_links'");
        
        if ($table_check && $table_check->num_rows > 0) {
            // Get admin social media links from database
            $social_sql = "SELECT platform, url, icon_class 
                          FROM admin_social_links 
                          WHERE admin_id = ? AND is_active = 1 
                          ORDER BY display_order";
            $social_stmt = $conn->prepare($social_sql);
            $social_stmt->bind_param("i", $admin_id);
            $social_stmt->execute();
            $social_result = $social_stmt->get_result();
            
            while ($social_row = $social_result->fetch_assoc()) {
                $row['social_links'][] = $social_row;
            }
            $social_stmt->close();
        }
        
        // If no social links in DB, use defaults
        if (empty($row['social_links'])) {
            $row['social_links'] = [
                ['platform' => 'Facebook', 'url' => 'https://facebook.com/LYFerrerJHSHS', 'icon_class' => 'fab fa-facebook-f'],
                ['platform' => 'Email', 'url' => 'mailto:admin@lyf.edu.ph', 'icon_class' => 'fas fa-envelope'],
                ['platform' => 'Phone', 'url' => 'tel:+6321234567', 'icon_class' => 'fas fa-phone']
            ];
        }
        
        $admins[] = $row;
    }
    $table_check->close();
}

// If no admins in database, use sample data
if (empty($admins)) {
    $admins = [
        [
            'id' => 1,
            'first_name' => 'Maria',
            'last_name' => 'Santos',
            'email' => 'principal@lyf.edu.ph',
            'profile_pic' => 'default_admin.png',
            'responsibility' => 'School Principal',
            'social_links' => [
                ['platform' => 'Facebook', 'url' => 'https://facebook.com/LYFerrerJHSHS', 'icon_class' => 'fab fa-facebook-f'],
                ['platform' => 'Email', 'url' => 'mailto:principal@lyf.edu.ph', 'icon_class' => 'fas fa-envelope'],
                ['platform' => 'Phone', 'url' => 'tel:+6321234567', 'icon_class' => 'fas fa-phone'],
                ['platform' => 'Messenger', 'url' => 'https://m.me/LYFerrerJHSHS', 'icon_class' => 'fab fa-facebook-messenger']
            ]
        ],
        [
            'id' => 2,
            'first_name' => 'Juan',
            'last_name' => 'Dela Cruz',
            'email' => 'research@lyf.edu.ph',
            'profile_pic' => 'default_admin.png',
            'responsibility' => 'Research Coordinator',
            'social_links' => [
                ['platform' => 'Email', 'url' => 'mailto:research@lyf.edu.ph', 'icon_class' => 'fas fa-envelope'],
                ['platform' => 'Messenger', 'url' => 'https://m.me/LYFerrerJHSHS', 'icon_class' => 'fab fa-facebook-messenger'],
                ['platform' => 'Website', 'url' => 'https://lyferrerjrseniorhighschool.com', 'icon_class' => 'fas fa-globe'],
                ['platform' => 'Twitter', 'url' => 'https://twitter.com/LYFerrerJHSHS', 'icon_class' => 'fab fa-twitter']
            ]
        ],
        [
            'id' => 3,
            'first_name' => 'Ana',
            'last_name' => 'Reyes',
            'email' => 'registrar@lyf.edu.ph',
            'profile_pic' => 'default_admin.png',
            'responsibility' => 'Registrar',
            'social_links' => [
                ['platform' => 'Email', 'url' => 'mailto:registrar@lyf.edu.ph', 'icon_class' => 'fas fa-envelope'],
                ['platform' => 'Phone', 'url' => 'tel:+6321234568', 'icon_class' => 'fas fa-phone'],
                ['platform' => 'Facebook', 'url' => 'https://facebook.com/LYFerrerJHSHS', 'icon_class' => 'fab fa-facebook-f']
            ]
        ]
    ];
}

// Helper function to get admin responsibility
function getAdminResponsibility($firstName) {
    $responsibilities = [
        'Maria' => 'School Principal',
        'Juan' => 'Research Coordinator',
        'Ana' => 'Registrar',
        'School' => 'Principal Administrator',
        'Research' => 'Research Coordinator',
        'Admin' => 'System Administrator'
    ];
    
    return $responsibilities[$firstName] ?? 'School Administrator';
}
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ResearchVault – Contact Administrators</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<style>
:root {
    --primary-purple: #8B5CF6;
    --deep-purple: #6D28D9;
    --vibrant-yellow: #FBBF24;
    --dark-bg: #0F0F1F;
}

body, html {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: 'Inter', sans-serif;
    background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a2e 100%);
    background-attachment: fixed;
}

.contact-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 1rem;
    position: relative;
}

.glass-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border-radius: 1rem;
    border: 1px solid rgba(139, 92, 246, 0.2);
    padding: 1.5rem;
    max-width: 900px;
    width: 100%;
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.15);
}

.logo-section {
    text-align: center;
    margin-bottom: 1.5rem;
}

.logo-images {
    display: flex;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
}

.logo-images img {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    border: 2px solid rgba(251, 191, 36, 0.3);
    object-fit: cover;
}

.main-heading {
    font-size: 1.75rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
    margin-bottom: 0.25rem;
}

.sub-heading {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    margin-bottom: 1rem;
}

.school-notice {
    background: rgba(139, 92, 246, 0.1);
    border: 1px solid rgba(139, 92, 246, 0.3);
    color: #E9D5FF;
    padding: 0.75rem 1rem;
    border-radius: 0.75rem;
    margin-bottom: 1.5rem;
    text-align: center;
    font-size: 0.9rem;
    line-height: 1.4;
}

/* Admin Cards Grid */
.admins-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
    margin-bottom: 1.5rem;
}

.admin-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: 0.875rem;
    padding: 1.25rem;
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.admin-card:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: var(--vibrant-yellow);
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(139, 92, 246, 0.2);
}

.admin-header {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    margin-bottom: 1rem;
}

.admin-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: 2px solid var(--vibrant-yellow);
    overflow: hidden;
    flex-shrink: 0;
    position: relative;
}

.admin-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.admin-avatar::after {
    content: '👆';
    position: absolute;
    top: -5px;
    right: -5px;
    background: var(--vibrant-yellow);
    color: var(--dark-bg);
    font-size: 0.7rem;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.admin-card:hover .admin-avatar::after {
    opacity: 1;
}

.admin-info h3 {
    color: white;
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0 0 0.25rem 0;
}

.admin-info p {
    color: var(--vibrant-yellow);
    font-size: 0.8rem;
    margin: 0 0 0.25rem 0;
    font-weight: 500;
}

.admin-email {
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.8rem;
    margin: 0;
}

.admin-social {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
}

.social-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: rgba(139, 92, 246, 0.15);
    color: white;
    text-decoration: none;
    border-radius: 0.5rem;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    border: 1px solid rgba(139, 92, 246, 0.3);
}

.social-btn:hover {
    background: rgba(139, 92, 246, 0.25);
    border-color: var(--vibrant-yellow);
    transform: translateY(-1px);
}

.view-details {
    position: absolute;
    top: 10px;
    right: 10px;
    color: var(--vibrant-yellow);
    font-size: 0.8rem;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.admin-card:hover .view-details {
    opacity: 1;
}

/* Modal Styles */
.modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    z-index: 1000;
    justify-content: center;
    align-items: center;
    padding: 1rem;
}

.modal-content {
    background: rgba(30, 30, 46, 0.95);
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: 1rem;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.modal-header {
    padding: 1.5rem;
    border-bottom: 1px solid rgba(139, 92, 246, 0.2);
    display: flex;
    align-items: center;
    gap: 1rem;
}

.modal-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 3px solid var(--vibrant-yellow);
    overflow: hidden;
    flex-shrink: 0;
}

.modal-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.modal-title h2 {
    color: white;
    font-size: 1.5rem;
    margin: 0 0 0.25rem 0;
}

.modal-title p {
    color: var(--vibrant-yellow);
    font-size: 1rem;
    margin: 0 0 0.25rem 0;
    font-weight: 500;
}

.modal-title .email {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    margin: 0;
}

.close-modal {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.6);
    font-size: 1.5rem;
    cursor: pointer;
    transition: color 0.3s ease;
}

.close-modal:hover {
    color: var(--vibrant-yellow);
}

.modal-body {
    padding: 1.5rem;
}

.modal-section {
    margin-bottom: 1.5rem;
}

.modal-section h3 {
    color: white;
    font-size: 1.1rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.modal-social-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 0.75rem;
}

.modal-social-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.875rem;
    background: rgba(139, 92, 246, 0.1);
    color: white;
    text-decoration: none;
    border-radius: 0.75rem;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.2s ease;
    border: 1px solid rgba(139, 92, 246, 0.2);
}

.modal-social-link:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: var(--vibrant-yellow);
    transform: translateY(-2px);
}

.modal-social-link i {
    font-size: 1.1rem;
}

.contact-actions {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
}

.action-btn {
    flex: 1;
    padding: 0.875rem 1rem;
    border-radius: 0.75rem;
    font-weight: 600;
    font-size: 0.9rem;
    text-decoration: none;
    text-align: center;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border: none;
    cursor: pointer;
}

.email-btn {
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    color: white;
}

.email-btn:hover {
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
}

.copy-btn {
    background: rgba(139, 92, 246, 0.15);
    color: white;
    border: 1px solid rgba(139, 92, 246, 0.3);
}

.copy-btn:hover {
    background: rgba(139, 92, 246, 0.25);
    border-color: var(--vibrant-yellow);
    transform: translateY(-2px);
}

/* Common Links */
.common-links {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(139, 92, 246, 0.2);
}

.common-links h3 {
    color: white;
    font-size: 1rem;
    margin-bottom: 0.75rem;
    text-align: center;
}

.common-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 0.75rem;
}

.common-link {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem;
    background: rgba(139, 92, 246, 0.1);
    color: white;
    text-decoration: none;
    border-radius: 0.75rem;
    font-size: 0.85rem;
    font-weight: 500;
    transition: all 0.2s ease;
    border: 1px solid rgba(139, 92, 246, 0.2);
}

.common-link:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: var(--vibrant-yellow);
}

/* Back Button */
.back-btn-container {
    text-align: center;
    margin-top: 1.5rem;
}

.back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.875rem 2rem;
    background: rgba(139, 92, 246, 0.15);
    color: white;
    text-decoration: none;
    border-radius: 0.75rem;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    border: 1px solid rgba(139, 92, 246, 0.3);
}

.back-btn:hover {
    background: rgba(139, 92, 246, 0.25);
    border-color: var(--vibrant-yellow);
    transform: translateY(-2px);
}

/* Footer */
.contact-footer {
    text-align: center;
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(139, 92, 246, 0.2);
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.8rem;
}

/* Responsive */
@media (max-width: 768px) {
    .glass-card {
        padding: 1.25rem;
    }
    
    .admins-grid {
        grid-template-columns: 1fr;
    }
    
    .modal-content {
        max-width: 95%;
    }
    
    .modal-header {
        flex-direction: column;
        text-align: center;
        gap: 0.75rem;
    }
    
    .modal-social-grid {
        grid-template-columns: 1fr;
    }
    
    .contact-actions {
        flex-direction: column;
    }
}

@media (max-width: 480px) {
    .admin-card {
        padding: 1rem;
    }
    
    .admin-header {
        gap: 0.75rem;
    }
    
    .admin-avatar {
        width: 50px;
        height: 50px;
    }
}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>

<div class="contact-container">
  <div class="glass-card">
    <div class="logo-section">
      <div class="logo-images">
        <img src="logo.png" alt="ResearchVault Logo" onerror="this.style.display='none'">
        <img src="logo3.jpg" alt="School Logo" onerror="this.style.display='none'">
      </div>
      <h1 class="main-heading">ResearchVault</h1>
      <p class="sub-heading">Contact School Administrators</p>
    </div>

    <div class="school-notice">
      <strong>🏫 Luis Y. Ferrer Jr. Senior High School</strong><br>
      <small>Click on any administrator card to view details and contact options</small>
    </div>

    <!-- Administrators Grid -->
    <div class="admins-grid">
      <?php foreach ($admins as $index => $admin): ?>
        <div class="admin-card" onclick="openAdminModal(<?php echo $index; ?>)">
          <span class="view-details"><i class="fas fa-expand-alt"></i></span>
          <div class="admin-header">
            <div class="admin-avatar">
              <?php if (file_exists('uploads/' . $admin['profile_pic'])): ?>
                <img src="uploads/<?php echo htmlspecialchars($admin['profile_pic']); ?>" 
                     alt="<?php echo htmlspecialchars($admin['first_name'] . ' ' . $admin['last_name']); ?>" loading="lazy" decoding="async">
              <?php else: ?>
                <img src="https://ui-avatars.com/api/?name=<?php echo urlencode($admin['first_name'] . '+' . $admin['last_name']); ?>&background=8B5CF6&color=fff&size=150" 
                     alt="<?php echo htmlspecialchars($admin['first_name'] . ' ' . $admin['last_name']); ?>" loading="lazy" decoding="async">
              <?php endif; ?>
            </div>
            <div class="admin-info">
              <h3><?php echo htmlspecialchars($admin['first_name'] . ' ' . $admin['last_name']); ?></h3>
              <p><?php echo htmlspecialchars($admin['responsibility']); ?></p>
              <p class="admin-email"><?php echo htmlspecialchars($admin['email']); ?></p>
            </div>
          </div>
          
          <div class="admin-social">
            <?php 
            // Show only first 3 social links on card
            $social_count = 0;
            foreach ($admin['social_links'] as $social): 
                if ($social_count < 3):
            ?>
              <a href="<?php echo htmlspecialchars($social['url']); ?>" 
                 target="_blank" 
                 class="social-btn"
                 title="<?php echo htmlspecialchars($social['platform']); ?>"
                 onclick="event.stopPropagation();">
                <i class="<?php echo htmlspecialchars($social['icon_class']); ?>"></i>
              </a>
            <?php 
                $social_count++;
                endif;
            endforeach; 
            ?>
          </div>
        </div>
      <?php endforeach; ?>
    </div>

    <!-- Common Contact Links -->
    <div class="common-links">
      <h3>Quick School Links</h3>
      <div class="common-grid">
        <a href="https://facebook.com/LYFerrerJHSHS" target="_blank" class="common-link">
          <i class="fab fa-facebook"></i> School Facebook
        </a>
        <a href="mailto:info@lyf.edu.ph" class="common-link">
          <i class="fas fa-envelope"></i> General Email
        </a>
        <a href="tel:+6321234567" class="common-link">
          <i class="fas fa-phone"></i> School Hotline
        </a>
        <a href="https://lyferrerjrseniorhighschool.com" target="_blank" class="common-link">
          <i class="fas fa-globe"></i> School Website
        </a>
      </div>
    </div>

    <!-- Back Button -->
    <div class="back-btn-container">
      <a href="signup.php" class="back-btn">
        <i class="fas fa-arrow-left"></i> Back to Registration
      </a>
    </div>

    <div class="contact-footer">
      <p>📞 Emergency: (046) 123-4567 | 🕒 Office Hours: Mon-Fri 8:00 AM - 5:00 PM</p>
      <p style="margin-top: 0.5rem; font-size: 0.75rem; color: rgba(255, 255, 255, 0.4);">
        <i class="fas fa-info-circle"></i> Click any administrator card for detailed contact options
      </p>
    </div>
  </div>
</div>

<!-- Admin Modal -->
<div id="adminModal" class="modal">
  <div class="modal-content">
    <button class="close-modal" onclick="closeAdminModal()">&times;</button>
    <div class="modal-header">
      <div class="modal-avatar" id="modalAvatar">
        <!-- Avatar will be inserted here -->
      </div>
      <div class="modal-title">
        <h2 id="modalName"></h2>
        <p id="modalRole"></p>
        <p class="email" id="modalEmail"></p>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-section">
        <h3><i class="fas fa-share-alt"></i> Contact Links</h3>
        <div class="modal-social-grid" id="modalSocialLinks">
          <!-- Social links will be inserted here -->
        </div>
      </div>
      
      <div class="contact-actions">
        <button class="action-btn email-btn" id="emailBtn">
          <i class="fas fa-envelope"></i> Send Email
        </button>
        <button class="action-btn copy-btn" id="copyBtn">
          <i class="fas fa-copy"></i> Copy Email
        </button>
      </div>
    </div>
  </div>
</div>

<script>
// Store admin data for modal
const admins = <?php echo json_encode($admins); ?>;

function openAdminModal(index) {
    const admin = admins[index];
    const modal = document.getElementById('adminModal');
    
    // Set modal content
    document.getElementById('modalName').textContent = admin.first_name + ' ' + admin.last_name;
    document.getElementById('modalRole').textContent = admin.responsibility || 'School Administrator';
    document.getElementById('modalEmail').textContent = admin.email;
    
    // Set avatar
    const modalAvatar = document.getElementById('modalAvatar');
    if (admin.profile_pic && admin.profile_pic !== 'default_admin.png') {
        modalAvatar.innerHTML = `<img src="uploads/${admin.profile_pic}" alt="${admin.first_name} ${admin.last_name}" loading="lazy" decoding="async">`;
    } else {
        modalAvatar.innerHTML = `<img src="https://ui-avatars.com/api/?name=${encodeURIComponent(admin.first_name + '+' + admin.last_name)}&background=8B5CF6&color=fff&size=150" alt="${admin.first_name} ${admin.last_name}" loading="lazy" decoding="async">`;
    }
    
    // Set social links
    const socialContainer = document.getElementById('modalSocialLinks');
    socialContainer.innerHTML = '';
    
    admin.social_links.forEach(social => {
        const socialLink = document.createElement('a');
        socialLink.href = social.url;
        socialLink.target = '_blank';
        socialLink.className = 'modal-social-link';
        socialLink.innerHTML = `
            <i class="${social.icon_class}"></i>
            <span>${social.platform}</span>
        `;
        socialContainer.appendChild(socialLink);
    });
    
    // Set email button action
    document.getElementById('emailBtn').onclick = function() {
        window.location.href = 'mailto:' + admin.email;
    };
    
    // Set copy button action
    document.getElementById('copyBtn').onclick = function() {
        navigator.clipboard.writeText(admin.email).then(() => {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Copied!';
            this.style.background = 'rgba(74, 222, 128, 0.2)';
            this.style.borderColor = '#4ade80';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
                this.style.borderColor = '';
            }, 2000);
        });
    };
    
    // Show modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeAdminModal() {
    const modal = document.getElementById('adminModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('adminModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAdminModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAdminModal();
    }
});

// Add click animation to admin cards
document.querySelectorAll('.admin-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Stop propagation for social buttons on cards
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
    });
});

// Prevent card click when clicking on email
document.querySelectorAll('.admin-email').forEach(email => {
    email.addEventListener('click', function(e) {
        e.stopPropagation();
        window.location.href = 'mailto:' + this.textContent;
    });
});
</script>

</body>
</html>
