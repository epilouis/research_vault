<?php
// Determine current page for active class highlighting
$currentPage = basename($_SERVER['PHP_SELF']);
?>
<!-- Sidebar -->
<aside id="sidebar" class="left-panel">
    <button id="sidebar-close" class="sidebar-close" aria-label="Close menu">×</button>
    
    <div class="flex items-center gap-3 mb-8">
        <div class="relative">
            <img src="logo.png" alt="ResearchVault Logo" class="h-10 w-10 rounded-lg border-2 border-white/20">
        </div>
         <div class="relative">
            <img src="logo 3.jpg" alt="ResearchVault Logo" class="h-10 w-10 rounded-lg border-2 border-white/20">
        </div>
        <h1 class="text-xl font-bold text-white">
            ResearchVault
        </h1>
    </div>
    
    <nav class="flex-1 space-y-2">
        <a href="dashboard.php" class="load-btn <?php echo $currentPage === 'dashboard.php' ? 'active' : ''; ?>">
            🏠 Dashboard
        </a>
        
        <?php if($role==='admin'): ?>
            <a href="upload_research.php" class="load-btn <?php echo $currentPage === 'upload_research.php' ? 'active' : ''; ?>">
                ⬆️ Upload Research
            </a>
            
            <a href="adminpanel.php" class="load-btn <?php echo $currentPage === 'adminpanel.php' ? 'active' : ''; ?>">
                🛡️ Admin Panel
            </a>
            
            <a href="create_admin.php" class="load-btn <?php echo $currentPage === 'create_admin.php' ? 'active' : ''; ?>">
                👑 Create Admin
            </a>
        <?php endif; ?>
        
        <a href="all_researches.php" class="load-btn <?php echo $currentPage === 'all_researches.php' ? 'active' : ''; ?>">
            📚 All Researches
        </a>
        
        <a href="edit_profile.php" class="load-btn <?php echo $currentPage === 'edit_profile.php' ? 'active' : ''; ?>">
            ✨ Edit Profile
        </a>
        
        <a href="about.php" class="load-btn <?php echo $currentPage === 'about.php' ? 'active' : ''; ?>">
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