<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/search_utils.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) { 
    echo '<div class="col-span-full text-center py-12 md:py-16">
        <div class="glass-card max-w-md mx-auto border border-purple-700/30 p-6 md:p-8">
            <div class="text-4xl md:text-6xl mb-4">🔒</div>
            <h3 class="text-white text-lg md:text-xl font-semibold mb-2">Access Denied</h3>
            <p class="text-purple-200 text-sm md:text-base">Please log in to view researches.</p>
        </div>
    </div>';
    exit(); 
}

$isAdminViewer = (($_SESSION['role'] ?? '') === 'admin');

// Get filter parameters from AJAX request.
$strand = trim($_GET['strand'] ?? '');
$search = trim($_GET['search'] ?? '');
$searchCorrection = rv_search_correct_query($conn, $search, false);
$searchForQuery = (string)$searchCorrection['corrected'];
$term = '%' . $searchForQuery . '%';

$base = "SELECT r.*, CONCAT_WS(' ', u.first_name, u.middle_name, u.last_name) AS uploader
         FROM researches r JOIN users u ON r.user_id = u.id";

if ($strand !== '' && $search !== '') {
    $stmt = $conn->prepare($base . " WHERE r.strand = ? AND (r.title LIKE ? OR CONCAT_WS(' ', u.first_name, u.middle_name, u.last_name) LIKE ? OR r.abstract LIKE ?) ORDER BY r.uploaded_at DESC");
    $stmt->bind_param('ssss', $strand, $term, $term, $term);
} elseif ($strand !== '') {
    $stmt = $conn->prepare($base . " WHERE r.strand = ? ORDER BY r.uploaded_at DESC");
    $stmt->bind_param('s', $strand);
} elseif ($search !== '') {
    $stmt = $conn->prepare($base . " WHERE r.title LIKE ? OR CONCAT_WS(' ', u.first_name, u.middle_name, u.last_name) LIKE ? OR r.abstract LIKE ? ORDER BY r.uploaded_at DESC");
    $stmt->bind_param('sss', $term, $term, $term);
} else {
    $stmt = $conn->prepare($base . " ORDER BY r.uploaded_at DESC");
}

$stmt->execute();
$result = $stmt->get_result();

// Check for errors
if (!$result) {
    error_log("Database error: " . $conn->error);
    echo '<div class="col-span-full text-center py-12 md:py-16">
        <div class="glass-card max-w-md mx-auto border border-purple-700/30 p-6 md:p-8">
            <div class="text-4xl md:text-6xl mb-4">❌</div>
            <h3 class="text-white text-lg md:text-xl font-semibold mb-2">Database Error</h3>
            <p class="text-purple-200 text-sm md:text-base">Please try again later.</p>
        </div>
    </div>';
    exit();
}

// Output the results
if ($result && $result->num_rows > 0) {
    while ($research = $result->fetch_assoc()) {
        ?>
        <!-- Research Card -->
        <div class="research-card glass-card border border-purple-500/30 hover:transform hover:scale-105 transition-all duration-500 relative overflow-hidden group">
          <!-- Shimmer Effect -->
          <div class="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <!-- Card Header -->
          <div class="mb-4 md:mb-6 relative z-10">
            <h3 class="font-bold text-white text-lg md:text-xl mb-2 md:mb-3 line-clamp-2 leading-tight group-hover:text-yellow-300 transition-colors duration-300">
              <?php echo htmlspecialchars($research['title']); ?>
            </h3>
            <div class="flex items-center gap-2 md:gap-3">
              <span class="bg-gradient-to-r from-purple-600 to-yellow-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-semibold border border-yellow-400/30">
                👤 <?php echo htmlspecialchars($research['uploader']); ?>
              </span>
            </div>
          </div>

          <!-- Card Info -->
          <div class="space-y-2 md:space-y-3 mb-4 md:mb-6 relative z-10">
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
              <span class="bg-gradient-to-r from-purple-500/30 to-yellow-500/30 text-yellow-300 px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl text-center text-xs md:text-sm font-bold border border-purple-400/30">
                🎓 <?php echo htmlspecialchars($research['strand']); ?>
              </span>
              <span class="text-yellow-300 text-center sm:text-right font-semibold bg-purple-600/20 px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg border border-yellow-400/20 text-xs md:text-sm">
                📅 <?php echo date('M d, Y', strtotime($research['uploaded_at'])); ?>
              </span>
            </div>
          </div>

          <!-- Abstract -->
          <p class="text-white/80 text-xs md:text-sm mb-4 md:mb-6 line-clamp-3 leading-relaxed md:leading-relaxed relative z-10 group-hover:text-white transition-colors duration-300">
            <?php 
            $abstract = $research['abstract'] ?? '';
            echo htmlspecialchars(strlen($abstract) > 120 ? substr($abstract, 0, 120) . '...' : $abstract); 
            ?>
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-2 md:gap-3 pt-4 md:pt-6 border-t border-purple-500/30 relative z-10">
            <a href="view_research.php?id=<?php echo (int)$research['id']; ?>" target="_blank" 
               class="action-btn view-btn flex-1 text-center bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white px-3 md:px-4 py-3 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 min-h-[44px] md:min-h-[52px] border border-purple-400/30 hover:border-yellow-400/50 hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-purple-500/30 text-xs md:text-sm">
              <span class="text-base md:text-lg">👁️</span>
              <span class="whitespace-nowrap">View Research</span>
            </a>
            <?php if ($isAdminViewer): ?>
            <a href="download_pdf.php?id=<?php echo (int)$research['id']; ?>" 
               class="action-btn download-btn flex-1 text-center bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 text-white px-3 md:px-4 py-3 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 min-h-[44px] md:min-h-[52px] border border-yellow-400/30 hover:border-purple-400/50 hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-yellow-500/30 text-xs md:text-sm">
              <span class="text-base md:text-lg">📥</span>
              <span class="whitespace-nowrap">Admin Download</span>
            </a>
            <?php endif; ?>
          </div>
        </div>
        <?php
    }
} else {
    // No results found
    echo '<div class="col-span-full text-center py-12 md:py-20">
        <div class="glass-card max-w-md md:max-w-2xl mx-auto border border-purple-500/30 p-6 md:p-12 relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-yellow-400/10"></div>
            <div class="relative z-10">
                <div class="text-6xl md:text-8xl mb-4 md:mb-6 animate-bounce">🔍</div>
                <h3 class="text-white text-xl md:text-2xl font-bold mb-3 md:mb-4">No Researches Found</h3>
                <p class="text-white/70 text-sm md:text-lg mb-4 md:mb-6">No research papers match your current filters.</p>';
    
    if (!empty($strand) || !empty($search)) {
        echo '<button onclick="clearFilters()" class="clear-filters-btn bg-gradient-to-r from-purple-600 to-yellow-600 hover:from-purple-500 hover:to-yellow-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 border border-yellow-400/30 hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-purple-500/30 text-sm md:text-base">
                🔄 Clear All Filters
              </button>';
    }
    echo '</div></div></div>';
}

$conn->close();
?>

<style>
/* Glass Card Enhancement */
.glass-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(25px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: 1.5rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

@media (min-width: 768px) {
    .glass-card {
        border-radius: 24px;
        padding: 2rem;
    }
}

.glass-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
        transparent, 
        var(--vibrant-yellow), 
        var(--primary-purple), 
        var(--vibrant-yellow), 
        transparent);
}

/* Research Card Specific Styles */
.research-card {
    background: linear-gradient(135deg, 
        rgba(139, 92, 246, 0.15), 
        rgba(251, 191, 36, 0.1));
    backdrop-filter: blur(25px);
    border-radius: 20px;
    border: 1px solid rgba(139, 92, 246, 0.3);
    padding: 1.5rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

@media (min-width: 768px) {
    .research-card {
        border-radius: 24px;
        padding: 2rem;
    }
}

.research-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
        0 25px 50px rgba(139, 92, 246, 0.4),
        0 0 60px rgba(251, 191, 36, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
    border-color: rgba(251, 191, 36, 0.6);
}

/* Action Button Styles */
.action-btn {
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    font-weight: 600;
}

.action-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.2), 
        transparent);
    transition: left 0.6s ease;
}

.action-btn:hover::before {
    left: 100%;
}

.view-btn:hover {
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow)) !important;
    transform: translateY(-3px) scale(1.05);
}

.download-btn:hover {
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple)) !important;
    transform: translateY(-3px) scale(1.05);
}

/* Clear Filters Button */
.clear-filters-btn {
    position: relative;
    overflow: hidden;
    transition: all 0.4s ease;
}

.clear-filters-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.3), 
        transparent);
    transition: left 0.6s ease;
}

.clear-filters-btn:hover::before {
    left: 100%;
}

.clear-filters-btn:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.5) !important;
}

/* Line Clamp Utilities */
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Mobile optimizations */
@media (max-width: 640px) {
    .glass-card {
        margin: 0.75rem 0;
        padding: 1.25rem;
        border-radius: 16px;
    }
    
    .research-card {
        padding: 1.25rem;
        border-radius: 16px;
    }
    
    /* Touch-friendly buttons */
    .action-btn {
        min-height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.75rem;
    }
}

/* Tablet optimizations */
@media (min-width: 641px) and (max-width: 1024px) {
    .research-card:hover {
        transform: translateY(-6px) scale(1.02);
    }
}

/* Large desktop optimizations */
@media (min-width: 1440px) {
    .action-btn {
        font-size: 0.875rem;
    }
}

/* Color Variables */
:root {
    --primary-purple: #8B5CF6;
    --deep-purple: #6D28D9;
    --vibrant-yellow: #FBBF24;
    --gold-yellow: #F59E0B;
    --electric-yellow: #FFD700;
    --dark-bg: #0F0F1F;
}

/* Safe area support for mobile devices */
@supports(padding: max(0px)) {
    .col-span-full {
        padding-left: max(1rem, env(safe-area-inset-left));
        padding-right: max(1rem, env(safe-area-inset-right));
    }
}

/* Print styles */
@media print {
    .action-btn,
    .clear-filters-btn {
        display: none !important;
    }
    
    .glass-card {
        background: white;
        border: 1px solid #ccc;
        box-shadow: none;
        break-inside: avoid;
    }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
    .research-card,
    .action-btn,
    .clear-filters-btn {
        transition: none;
    }
    
    .research-card:hover {
        transform: none;
    }
}
</style>

<script>
// Function to clear filters (will be available in the global scope)
function clearFilters() {
    const strandInput = document.getElementById('allStrand');
    const searchInput = document.getElementById('searchInput');
    
    if (strandInput) strandInput.value = '';
    if (searchInput) searchInput.value = '';
    
    // Trigger the filter change to reload researches
    if (strandInput) {
        strandInput.dispatchEvent(new Event('change'));
    }
}

// Add particle effects to cards when loaded via AJAX
document.addEventListener('DOMContentLoaded', function() {
    addParticleEffects();
});

function addParticleEffects() {
    const cards = document.querySelectorAll('.research-card');
    cards.forEach(card => {
        if (!card.hasAttribute('data-particles-added')) {
            card.setAttribute('data-particles-added', 'true');
            
            // Add hover effects
            card.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) { // Only on desktop
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                    this.style.boxShadow = '0 25px 50px rgba(139, 92, 246, 0.4), 0 0 60px rgba(251, 191, 36, 0.3)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (window.innerWidth > 768) { // Only on desktop
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '';
                }
            });
        }
    });
}

// Re-initialize effects when content is loaded via AJAX
if (typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                addParticleEffects();
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}
</script>