<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

$pageTitle = 'Dashboard';

// Analytics
$totalResearches = (int) $conn->query("SELECT COUNT(*) AS total FROM researches")->fetch_assoc()['total'];
$totalAdmins = (int) $conn->query("SELECT COUNT(*) AS total FROM users WHERE role='admin'")->fetch_assoc()['total'];
$totalUploadsYear = (int) $conn->query("SELECT COUNT(*) AS total FROM researches WHERE YEAR(uploaded_at)=YEAR(CURDATE())")->fetch_assoc()['total'];
$totalStrands = (int) $conn->query("SELECT COUNT(DISTINCT strand) AS total FROM researches")->fetch_assoc()['total'];

// Chart data
$chartRows = $conn->query("SELECT YEAR(uploaded_at) AS year, COUNT(*) AS total FROM researches GROUP BY YEAR(uploaded_at) ORDER BY YEAR(uploaded_at)");
$chart_labels = [];
$chart_data = [];
while ($r = $chartRows->fetch_assoc()) {
    $chart_labels[] = $r['year'];
    $chart_data[] = (int)$r['total'];
}

// Teachers (Admins) - Get count for pagination
$totalTeachers = $conn->query("SELECT COUNT(*) as total FROM users WHERE role = 'admin'")->fetch_assoc()['total'];
$teachersPerPage = 6;
$currentTeacherPage = isset($_GET['teacher_page']) ? max(1, intval($_GET['teacher_page'])) : 1;
$teacherOffset = ($currentTeacherPage - 1) * $teachersPerPage;

// FIXED: Using CONCAT to combine first, middle, and last names
$teachers = $conn->query("
    SELECT u.id, 
           CONCAT(
               COALESCE(u.first_name, ''), 
               ' ', 
               COALESCE(u.middle_name, ''), 
               ' ', 
               COALESCE(u.last_name, '')
           ) AS name,
           u.profile_pic, 
           COUNT(r.id) AS uploads
    FROM users u
    LEFT JOIN researches r ON u.id = r.user_id
    WHERE u.role = 'admin'
    GROUP BY u.id
    ORDER BY u.last_name ASC, u.first_name ASC
    LIMIT $teachersPerPage OFFSET $teacherOffset
");
// Get Top Contributor (Admin with most uploads)
$topContributorQuery = $conn->query("
    SELECT u.id,
           CONCAT(
               COALESCE(u.first_name, ''), ' ',
               COALESCE(u.middle_name, ''), ' ',
               COALESCE(u.last_name, '')
           ) AS name,
           u.profile_pic,
           COUNT(r.id) AS uploads
    FROM users u
    LEFT JOIN researches r ON u.id = r.user_id
    WHERE u.role = 'admin'
    GROUP BY u.id
    ORDER BY uploads DESC
    LIMIT 1
");

if ($topContributorQuery && $topContributorQuery->num_rows > 0) {
    $topContributorData = $topContributorQuery->fetch_assoc();
    $topContributor = $topContributorData['name'];
    $topContributorPic = $topContributorData['profile_pic'];
    $topContributorUploads = (int)$topContributorData['uploads'];
} else {
    $topContributor = 'N/A';
    $topContributorPic = 'default.png'; // fallback image
    $topContributorUploads = 0;
}


$totalTeacherPages = ceil($totalTeachers / $teachersPerPage);

require_once 'includes/header.php';
require_once 'includes/sidebar.php';
?>

<!-- Right Panel -->
<main class="right-panel" id="main-content">
    <div class="dashboard-header">
        <div class="header-content">
            <div class="flex items-center gap-4 mb-4">
                <button id="hamburger" class="hamburger" aria-label="Open menu">☰</button>
                <div class="relative">
                    <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500">
                        <?php if (isset($profilePic) && $profilePic): ?>
                            <img src="<?= htmlspecialchars($profilePic); ?>" 
                                 alt="Profile Picture" 
                                 class="w-full h-full object-cover profile-pic-img">
                        <?php endif; ?>
                    </div>
                </div>
                <div>
                    <h2 class="main-heading">Research Dashboard</h2>
                    <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);">
                        <?php 
                        // Display the user's full name if available in session
                        if (isset($_SESSION['first_name']) && isset($_SESSION['last_name'])) {
                            echo htmlspecialchars($_SESSION['first_name'] . ' ' . $_SESSION['last_name']);
                        } else if (isset($name)) {
                            echo htmlspecialchars($name);
                        } else {
                            echo 'User';
                        }
                        ?>
                    </span></p>
                    <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role ?? 'user')); ?></p>
                </div>
            </div>
        </div>
    </div>

    <!-- Teachers Section -->
<div class="mb-12">
    <div class="flex justify-between items-center mb-8">
        <h3 class="main-heading">👨‍🏫 Research Mentors</h3>
        <?php if ($totalTeachers > $teachersPerPage): ?>
        <div class="text-sm">
            Page <?php echo $currentTeacherPage; ?> of <?php echo $totalTeacherPages; ?>
        </div>
        <?php endif; ?>
    </div>
    
    <div id="teacherList" class="responsive-grid teachers-grid">
        <?php 
        $teacherCount = 0;
        while ($t = $teachers->fetch_assoc()): 
            $teacherCount++;
            $profileFile = trim($t['profile_pic'] ?? '');
            $teacherPic = (!empty($profileFile) && file_exists(__DIR__ . '/uploads/' . $profileFile))
                ? 'uploads/' . $profileFile
                : 'uploads/default.png';
            // Clean up extra spaces in the name
            $teacherName = preg_replace('/\s+/', ' ', trim($t['name']));
        ?>
            <a href="teacher_profile.php?id=<?= (int)$t['id']; ?>" class="teacher-card hover-lift">
                <div class="flex items-center gap-4">
                    <div class="relative">
                        <div class="relative w-16 h-16 rounded-full overflow-hidden border-3 border-purple-500">
                            <?php if ($teacherPic): ?>
                                <img src="<?= htmlspecialchars($teacherPic); ?>" 
                                     alt="<?= htmlspecialchars($teacherName); ?>" 
                                     class="w-full h-full object-cover">
                            <?php endif; ?>
                        </div>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="font-bold text-lg leading-tight truncate">
                            <?= htmlspecialchars($teacherName); ?>
                        </div>
                        <div class="text-sm font-semibold mt-1" style="color: var(--primary-color);">
                            📚 <?= (int)$t['uploads']; ?> publications
                        </div>
                    </div>
                </div>
            </a>
        <?php endwhile; ?>
    </div>
    
        <!-- PAGINATION SECTION -->
        <?php if ($totalTeacherPages > 1): ?>
        <div class="pagination" id="teacherPagination">
            <?php 
            // Show first page button
            if ($currentTeacherPage > 1): ?>
                <button class="page-btn" onclick="window.location.href='?teacher_page=1'">
                    « First
                </button>
            <?php endif; ?>
            
            <?php if ($currentTeacherPage > 1): ?>
                <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $currentTeacherPage - 1; ?>'">
                    ‹ Prev
                </button>
            <?php endif; ?>
            
            <?php 
            // Show page numbers
            $maxPagesToShow = 5;
            $startPage = max(1, $currentTeacherPage - floor($maxPagesToShow / 2));
            $endPage = min($totalTeacherPages, $startPage + $maxPagesToShow - 1);
            
            // Adjust start page if we're near the end
            if ($endPage - $startPage + 1 < $maxPagesToShow) {
                $startPage = max(1, $endPage - $maxPagesToShow + 1);
            }
            
            for ($p = $startPage; $p <= $endPage; $p++): ?>
                <button class="page-btn <?php echo $p == $currentTeacherPage ? 'active' : ''; ?>" 
                        onclick="window.location.href='?teacher_page=<?php echo $p; ?>'">
                    <?php echo $p; ?>
                </button>
            <?php endfor; ?>
            
            <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $currentTeacherPage + 1; ?>'">
                    Next ›
                </button>
            <?php endif; ?>
            
            <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $totalTeacherPages; ?>'">
                    Last »
                </button>
            <?php endif; ?>
        </div>
        <?php endif; ?>
    </div>

    <!-- Analytics Grid -->
    <div class="responsive-grid analytics-grid mb-12">
        <div class="analytics-card hover-lift">
            <div class="icon">📚</div>
            <div class="text-sm mb-2 font-semibold">Total Research Papers</div>
            <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalResearches; ?></div>
            <div class="text-xs mt-2">All-time collection</div>
        </div>
        <div class="analytics-card hover-lift">
            <div class="icon">👨‍🏫</div>
            <div class="text-sm mb-2 font-semibold">Research Mentors</div>
            <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalAdmins; ?></div>
            <div class="text-xs mt-2">Active faculty</div>
        </div>
<div class="analytics-card hover-lift p-4 flex flex-col items-center text-center">
    <div class="icon text-3xl mb-2">🏆</div>
    <div class="text-sm font-semibold mb-2">Top Contributor</div>
    
    <!-- Bigger profile pic -->
    <?php 
        $profilePath = $topContributorPic && file_exists("uploads/".$topContributorPic) 
            ? "uploads/".$topContributorPic 
            : "uploads/default.png"; 
    ?>
    <img src="<?php echo $profilePath; ?>" 
         alt="profile" 
         class="w-24 h-24 rounded-full border-4 border-primary mb-3 shadow-lg">

    <div class="text-lg font-bold mb-1" style="color: var(--primary-color);"><?php echo $topContributor; ?></div>
    <div class="text-xs text-gray-500">Uploads this year: <?php echo $topContributorUploads; ?></div>
</div>



        <div class="analytics-card hover-lift">
            <div class="icon">🔬</div>
            <div class="text-sm mb-2 font-semibold">Academic Strands</div>
            <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalStrands; ?></div>
            <div class="text-xs mt-2">Diverse fields</div>
        </div>
        <!-- In the analytics grid section, add this card (only for admins) -->
<?php if ($role === 'admin'): ?>
<div class="analytics-card hover-lift" id="openGenerateCodeModal" style="cursor: pointer;">
    <div class="icon">🔑</div>
    <div class="text-sm mb-2 font-semibold">Generate Registration Code</div>
    <div class="text-3xl font-bold" style="color: var(--primary-color);">+</div>
    <div class="text-xs mt-2">Create student registration codes</div>
</div>
    <div class="analytics-card hover-lift" style="cursor: pointer;">    
<a href="admin_social.php" class="btn">
    <i class="fas fa-share-alt"></i> Manage Social Links
</a>
        </div>
<?php endif; ?>
<!-- Generate Code Modal -->
<div id="generateCodeModal" class="modal">
    <div class="modal-content max-w-md">
        <div class="modal-header">
            <h3 class="text-xl font-bold">🔑 Generate Registration Code</h3>
            <button class="modal-close" onclick="closeModal('generateCodeModal')">×</button>
        </div>
        <div class="modal-body">
            <form id="generateCodeForm">
                <div class="form-group">
                    <label class="form-label">
                        <span>📅</span>
                        <span>Expiration Date (Optional)</span>
                    </label>
                    <input type="datetime-local" name="expires_at" class="form-input">
                    <p class="text-xs mt-1">Leave empty for no expiration</p>
                </div>
                
                <div class="form-group">
                    <label class="form-label">
                        <span>🔢</span>
                        <span>Max Uses (Optional)</span>
                    </label>
                    <input type="number" name="max_uses" min="1" value="1" class="form-input">
                    <p class="text-xs mt-1">Number of times this code can be used (default: 1)</p>
                </div>
                
                <button type="submit" class="submit-btn w-full">
                    🔑 Generate Code
                </button>
            </form>
            
            <div id="codeResult" class="code-result hidden">
                <p class="font-bold text-center">Your generated code:</p>
                <p id="generatedCode" class="generated-code mt-2"></p>
                <button id="copyCodeBtn" class="copy-btn">
                    📋 Copy Code
                </button>
                <p class="text-sm mt-3 text-center">Share this code with students for registration</p>
            </div>
            
            <!-- Recent Codes Section -->
            <div class="code-list" id="recentCodes">
                <!-- Recent codes will be loaded here -->
            </div>
        </div>
    </div>
</div>
    </div>

    <!-- Chart Section -->
   <?php
// First, get the data for the chart
$chartQuery = "SELECT year, COUNT(*) as count FROM researches GROUP BY year ORDER BY year ASC";
$chartResult = $conn->query($chartQuery);

$years = [];
$counts = [];
$colors = [];

// Define color palette
$primaryColors = ['rgba(124, 58, 237, 0.7)', 'rgba(139, 92, 246, 0.7)', 'rgba(124, 58, 237, 0.5)'];
$hoverColors = ['rgba(124, 58, 237, 0.9)', 'rgba(139, 92, 246, 0.9)', 'rgba(124, 58, 237, 0.7)'];

if ($chartResult && $chartResult->num_rows > 0) {
    $i = 0;
    while($row = $chartResult->fetch_assoc()) {
        $years[] = $row['year'];
        $counts[] = $row['count'];
        // Alternate colors for better visual distinction
        $colors[] = $primaryColors[$i % count($primaryColors)];
        $hoverColorsArr[] = $hoverColors[$i % count($hoverColors)];
        $i++;
    }
} else {
    // Fallback data if no researches
    $years = [date('Y')];
    $counts = [0];
    $colors = [$primaryColors[0]];
    $hoverColorsArr = [$hoverColors[0]];
}
?>

<div class="chart-container hover-lift">
    <div class="flex justify-between items-center mb-6">
        <h3 class="font-bold text-xl" style="color: var(--primary-color);">📊 Research Publications by Year</h3>
        <div class="flex items-center gap-2 text-sm">
            <div class="flex items-center gap-1">
                <div class="w-3 h-3 rounded-full" style="background: <?php echo $primaryColors[0]; ?>"></div>
                <span>Researches</span>
            </div>
        </div>
    </div>
    <div style="height:250px; min-height:250px; position: relative;">
        <canvas id="yearChart"></canvas>
    </div>
    
    <!-- Statistics Summary -->
    <div class="mt-4 pt-4 border-t" style="border-color: var(--border-color);">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="text-center">
                <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo array_sum($counts); ?></div>
                <div class="text-sm" style="color: var(--text-secondary);">Total Researches</div>
            </div>
            <div class="text-center">
                <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo count($years); ?></div>
                <div class="text-sm" style="color: var(--text-secondary);">Years Covered</div>
            </div>
            <div class="text-center">
                <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo max($counts); ?></div>
                <div class="text-sm" style="color: var(--text-secondary);">Most in a Year</div>
            </div>
            <div class="text-center">
                <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo number_format(array_sum($counts) / count($years), 1); ?></div>
                <div class="text-sm" style="color: var(--text-secondary);">Average per Year</div>
            </div>
        </div>
    </div>
</div>


</main>
</div>
<script>
    
document.addEventListener('DOMContentLoaded', function() {
    const yearCtx = document.getElementById('yearChart').getContext('2d');
    
    // Prepare chart data
    const years = <?php echo json_encode($years); ?>;
    const counts = <?php echo json_encode($counts); ?>;
    const colors = <?php echo json_encode($colors); ?>;
    const hoverColors = <?php echo json_encode($hoverColorsArr ?? $colors); ?>;
    
    // Create gradient for each bar
    const gradients = years.map((year, index) => {
        const gradient = yearCtx.createLinearGradient(0, 0, 0, 250);
        gradient.addColorStop(0, colors[index].replace('0.7', '0.8'));
        gradient.addColorStop(1, colors[index].replace('0.7', '0.4'));
        return gradient;
    });
    
    // Get theme for chart colors
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isDark ? '#F8FAFC' : '#1F2937';
    const secondaryTextColor = isDark ? '#CBD5E1' : '#6B7280';
    
    // Create the chart
    const yearChart = new Chart(yearCtx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: 'Research Publications',
                data: counts,
                backgroundColor: gradients,
                borderColor: colors.map(color => color.replace('0.7', '1')),
                borderWidth: 1,
                borderRadius: 6,
                hoverBackgroundColor: hoverColors,
                hoverBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? '#F8FAFC' : '#1F2937',
                    bodyColor: isDark ? '#CBD5E1' : '#6B7280',
                    borderColor: isDark ? 'rgba(124, 58, 237, 0.3)' : 'rgba(124, 58, 237, 0.2)',
                    borderWidth: 1,
                    padding: 12,
                    boxPadding: 6,
                    callbacks: {
                        label: function(context) {
                            const count = context.raw;
                            const year = context.label;
                            return `${year}: ${count} research${count !== 1 ? 'es' : ''}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: '500'
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        precision: 0,
                        callback: function(value) {
                            if (value % 1 === 0) {
                                return value;
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: 'Number of Publications',
                        color: secondaryTextColor,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });
    
    // Update chart colors when theme changes
    document.getElementById('themeToggle').addEventListener('click', function() {
        setTimeout(() => {
            const isDarkNow = document.documentElement.getAttribute('data-theme') === 'dark';
            const newGridColor = isDarkNow ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
            const newTextColor = isDarkNow ? '#F8FAFC' : '#1F2937';
            const newSecondaryTextColor = isDarkNow ? '#CBD5E1' : '#6B7280';
            
            yearChart.options.scales.x.grid.color = newGridColor;
            yearChart.options.scales.y.grid.color = newGridColor;
            yearChart.options.scales.x.ticks.color = newTextColor;
            yearChart.options.scales.y.ticks.color = newTextColor;
            yearChart.options.scales.y.title.color = newSecondaryTextColor;
            yearChart.options.plugins.tooltip.backgroundColor = isDarkNow ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)';
            yearChart.options.plugins.tooltip.titleColor = isDarkNow ? '#F8FAFC' : '#1F2937';
            yearChart.options.plugins.tooltip.bodyColor = isDarkNow ? '#CBD5E1' : '#6B7280';
            
            yearChart.update();
        }, 100);
    });
    
    // Add click functionality to bars
    yearChart.canvas.addEventListener('click', function(evt) {
        const points = yearChart.getElementsAtEventForMode(evt, 'nearest', { intersect: true }, true);
        if (points.length) {
            const firstPoint = points[0];
            const year = yearChart.data.labels[firstPoint.index];
            const count = yearChart.data.datasets[0].data[firstPoint.index];
            
            // Show toast notification
            showToast(`Year ${year}: ${count} research${count !== 1 ? 'es' : ''} published`, 'info');
            
            // Optional: Navigate to filtered view of researches for that year
            // window.location.href = `all_researches.php?year=${year}`;
        }
    });
});

// Helper function for toast notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = type === 'success' ? '✅ ' : type === 'error' ? '❌ ' : type === 'warning' ? '⚠️ ' : 'ℹ️ ';
    toast.textContent += message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// Enhanced loading function
function showLoading() {
    // Remove existing loader if any
    hideLoading();
    
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.className = 'fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] backdrop-blur-sm';
    loader.innerHTML = `
        <div class="text-center">
            <div class="loading-spinner mx-auto" style="width: 60px; height: 60px; border-width: 4px; border-color: var(--primary-color) transparent transparent transparent;"></div>
            <p class="mt-4 text-white font-medium">Loading...</p>
        </div>
    `;
    document.body.appendChild(loader);
    document.body.style.overflow = 'hidden';
}

function hideLoading() {
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.remove();
        document.body.style.overflow = 'auto';
    }
}

// Toast notification function
function showToast(message, type = 'error') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast ${type} fixed top-4 right-4 z-[9999] bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 border-l-4 ${
        type === 'error' ? 'border-red-500' : 'border-green-500'
    }`;
    toast.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="text-xl">${type === 'error' ? '❌' : '✅'}</span>
            <span class="font-medium">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-gray-500 hover:text-gray-700">×</button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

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

// Open modals when clicking buttons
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

// Chart Configuration



// Update chart theme
function updateChartTheme() {
    if (yearChart) {
        const isDark = currentTheme === 'dark';
        const textColor = isDark ? '#F8FAFC' : '#1F2937';
        const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
        
        yearChart.options.plugins.legend.labels.color = textColor;
        yearChart.options.scales.x.ticks.color = textColor;
        yearChart.options.scales.y.ticks.color = textColor;
        yearChart.options.scales.x.grid.color = gridColor;
        yearChart.options.scales.y.grid.color = gridColor;
        yearChart.options.plugins.tooltip.backgroundColor = isDark ? '#1E293B' : '#FFFFFF';
        yearChart.options.plugins.tooltip.titleColor = textColor;
        yearChart.options.plugins.tooltip.bodyColor = textColor;
        
        yearChart.update();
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

// View Teacher Function
function viewTeacher(id) {
    showLoading();
    fetch('teacher_profile.php?id=' + id)
        .then(res => res.text())
        .then(html => {
            document.getElementById('main-content').innerHTML = html;
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (window.innerWidth <= 768) closeSidebar();
            hideLoading();
        })
        .catch(error => {
            console.error('Error loading teacher profile:', error);
            hideLoading();
        });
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

// FIXED: Enhanced Form Validation for Upload Modal with AJAX upload to dashboard.php
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const fileInput = this.querySelector('#pdfFile');
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Validate file
        if (!fileInput.files[0]) {
            showToast('Please select a PDF file', 'error');
            return;
        }
        
        const fileSize = fileInput.files[0].size / 1024 / 1024; // MB
        if (fileSize > 10) {
            showToast('File size must be less than 10MB', 'error');
            return;
        }
        
        if (!fileInput.files[0].name.toLowerCase().endsWith('.pdf')) {
            showToast('Only PDF files are allowed (.pdf extension)', 'error');
            return;
        }
        
        // Validate all required fields
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#EF4444';
            } else {
                field.style.borderColor = '';
            }
        });
        
        if (!isValid) {
            showToast('Please fill in all required fields', 'error');
            return;
        }
        
        // Validate year
        const yearField = this.querySelector('input[name="year"]');
        const currentYear = new Date().getFullYear();
        if (parseInt(yearField.value) < 2000 || parseInt(yearField.value) > currentYear) {
            showToast(`Year must be between 2000 and ${currentYear}`, 'error');
            return;
        }
        
        // Validate abstract length
        const abstractField = this.querySelector('textarea[name="abstract"]');
        if (abstractField.value.trim().length < 20) {
            showToast('Abstract must be at least 20 characters', 'error');
            return;
        }
        
        // Show loading
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Uploading...';
        submitBtn.disabled = true;
        
        try {
            // Create FormData
            const formData = new FormData(this);
            
            // Send via fetch to dashboard.php (upload handling is now in dashboard.php)
            const response = await fetch('dashboard.php', {
                method: 'POST',
                body: formData
            });
            
            let result;
            try {
                result = await response.json();
            } catch (jsonError) {
                console.error('JSON Parse Error:', jsonError);
                showToast('Server returned invalid response. Please try again.', 'error');
                return;
            }
            
            if (result.success) {
                showToast(result.message || 'Research uploaded successfully!', 'success');
                closeModal('uploadModal');
                this.reset();
                // Refresh the page after a short delay
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            } else {
                // Split error messages if they contain newlines
                const errorMessages = result.message.split('\\n');
                errorMessages.forEach(msg => {
                    if (msg.trim()) {
                        showToast(msg.trim(), 'error');
                    }
                });
            }
        } catch (error) {
            console.error('Upload error:', error);
            showToast('Network error. Please check your connection and try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Add real-time file validation
const pdfFileInput = document.getElementById('pdfFile');
if (pdfFileInput) {
    pdfFileInput.addEventListener('change', function() {
        if (this.files[0]) {
            const fileSize = this.files[0].size / 1024 / 1024; // MB
            if (fileSize > 10) {
                showToast('File size must be less than 10MB', 'error');
                this.value = '';
            }
            
            if (!this.files[0].name.toLowerCase().endsWith('.pdf')) {
                showToast('Only PDF files are allowed', 'error');
                this.value = '';
            }
        }
    });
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
    
    // Check if there are any upload success messages in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('upload_success')) {
        showToast('Research uploaded successfully!', 'success');
    }
});

// Create uploads directory if it doesn't exist (for file uploads)
function ensureUploadsDirectory() {
    fetch('ensure_uploads.php')
        .then(response => response.json())
        .then(data => {
            if (!data.success) {
                console.warn('Uploads directory issue:', data.message);
            }
        })
        .catch(error => console.error('Error checking uploads directory:', error));
}

// Call this function when dashboard loads
if (window.innerWidth > 768) {
    ensureUploadsDirectory();
}
    // ========== ADDED: All Researches Modal Filtering ==========
function setupResearchFilters() {
    const researchModal = document.getElementById('allResearchesModal');
    if (!researchModal) return;
    
    const researchItems = document.querySelectorAll('#modalResearchList .modal-research-item');
    const strandFilter = document.getElementById('modalStrandFilter');
    const searchFilter = document.getElementById('modalSearchInput');
    
    // If no research items or filter elements, return
    if (!researchItems.length || !strandFilter || !searchFilter) return;
    
    // Create an array to store research data for filtering
    const researchData = Array.from(researchItems).map(item => ({
        element: item,
        strand: item.getAttribute('data-strand') || '',
        title: item.getAttribute('data-title') || '',
        authors: item.getAttribute('data-authors') || '',
        uploader: item.getAttribute('data-uploader') || '',
        abstract: item.getAttribute('data-abstract') || ''
    }));
    
    // Filter function
    function filterResearches() {
        const selectedStrand = strandFilter.value;
        const searchTerm = searchFilter.value.trim().toLowerCase();
        
        researchData.forEach(data => {
            let matches = true;
            
            // Filter by strand
            if (selectedStrand && data.strand !== selectedStrand) {
                matches = false;
            }
            
            // Filter by search term
            if (matches && searchTerm) {
                const searchIn = [
                    data.title,
                    data.authors,
                    data.uploader,
                    data.abstract
                ].join(' ').toLowerCase();
                
                if (!searchIn.includes(searchTerm)) {
                    matches = false;
                }
            }
            
            // Show/hide element
            data.element.style.display = matches ? 'block' : 'none';
        });
        
        // Show message if no results
        const visibleItems = Array.from(researchItems).filter(item => 
            item.style.display !== 'none'
        );
        
        const noResultsMsg = document.getElementById('noResultsMessage');
        if (visibleItems.length === 0) {
            if (!noResultsMsg) {
                const messageDiv = document.createElement('div');
                messageDiv.id = 'noResultsMessage';
                messageDiv.className = 'text-center py-8';
                messageDiv.innerHTML = `
                    <div class="text-5xl mb-4">🔍</div>
                    <p class="text-lg font-medium">No research papers found</p>
                    <p class="mt-2 text-sm">Try adjusting your filters</p>
                `;
                document.getElementById('modalResearchList').appendChild(messageDiv);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }
    
    // Add event listeners
    strandFilter.addEventListener('change', filterResearches);
    
    searchFilter.addEventListener('input', function(e) {
        // Debounce the search for better performance
        clearTimeout(searchFilter.timeout);
        searchFilter.timeout = setTimeout(filterResearches, 300);
    });
    
    // Reset filters when modal closes
    const modalCloseBtn = researchModal.querySelector('.modal-close');
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', function() {
            setTimeout(() => {
                strandFilter.value = '';
                searchFilter.value = '';
                filterResearches();
            }, 300);
        });
    }
}

// Initialize filters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupResearchFilters();
    
    // Also initialize when modal is opened (in case content is loaded dynamically)
    const allResearchesBtn = document.getElementById('openAllResearchesModal');
    if (allResearchesBtn) {
        allResearchesBtn.addEventListener('click', function() {
            setTimeout(setupResearchFilters, 100);
        });
    }
});
// Generate Code Functionality
document.getElementById('openGenerateCodeModal')?.addEventListener('click', function(e) {
    e.preventDefault();
    openModal('generateCodeModal');
    if (window.innerWidth <= 768) closeSidebar();
    loadRecentCodes(); // Load recent codes when modal opens
});

// Handle generate code form submission
const generateCodeForm = document.getElementById('generateCodeForm');
if (generateCodeForm) {
    generateCodeForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Show loading
        submitBtn.innerHTML = '<span class="loading-spinner" style="width: 20px; height: 20px;"></span> Generating...';
        submitBtn.disabled = true;
        
        // Hide previous result
        document.getElementById('codeResult').classList.add('hidden');
        
        try {
            const formData = new FormData(this);
            
            const response = await fetch('ajax_generate_code.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                // Show the generated code
                document.getElementById('generatedCode').textContent = result.code;
                document.getElementById('codeResult').classList.remove('hidden');
                showToast(result.message, 'success');
                loadRecentCodes(); // Reload recent codes
            } else {
                showToast(result.message, 'error');
            }
        } catch (error) {
            console.error('Generate code error:', error);
            showToast('Network error. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Copy code to clipboard
document.getElementById('copyCodeBtn')?.addEventListener('click', function() {
    const code = document.getElementById('generatedCode').textContent;
    navigator.clipboard.writeText(code).then(() => {
        showToast('Code copied to clipboard!', 'success');
        this.innerHTML = '✅ Copied!';
        setTimeout(() => {
            this.innerHTML = '📋 Copy Code';
        }, 2000);
    });
});

// Load recent codes
async function loadRecentCodes() {
    try {
        const response = await fetch('ajax_get_codes.php');
        const result = await response.json();
        
        if (result.success) {
            const codesList = document.getElementById('recentCodes');
            if (result.codes.length === 0) {
                codesList.innerHTML = '<p class="text-center text-gray-500 py-4">No codes generated yet.</p>';
                return;
            }
            
            codesList.innerHTML = '';
            result.codes.forEach(code => {
                let statusClass, statusText;
                
                if (!code.is_active) {
                    statusClass = 'inactive';
                    statusText = 'Inactive';
                } else if (code.expires_at && new Date(code.expires_at) < new Date()) {
                    statusClass = 'expired';
                    statusText = 'Expired';
                } else if (code.used_count >= code.max_uses) {
                    statusClass = 'used-up';
                    statusText = 'Used Up';
                } else {
                    statusClass = 'active';
                    statusText = 'Active';
                }
                
              // In loadRecentCodes function, update code item creation:
const codeItem = document.createElement('div');
codeItem.className = 'code-item';
codeItem.setAttribute('data-code-id', code.id);
codeItem.innerHTML = `
    <div class="code-info">
        <div class="code-value">${code.code}</div>
        <div class="code-meta">
            Created: ${new Date(code.created_at).toLocaleDateString()}
            <span class="code-stat ${statusClass}">${statusText}</span>
            <span>Uses: ${code.used_count}/${code.max_uses}</span>
            ${code.expires_at ? `<span>Expires: ${new Date(code.expires_at).toLocaleDateString()}</span>` : ''}
            ${code.created_by_name ? `<span>By: ${code.created_by_name}</span>` : ''}
        </div>
    </div>
    <div class="code-actions">
        <button class="code-copy" onclick="copyCode('${code.code}')" title="Copy code">
            📋
        </button>
        <button class="code-delete" onclick="deactivateCode(${code.id})" 
                ${!code.is_active ? 'disabled' : ''}
                title="Delete code">
            🗑️
        </button>
    </div>
`;
                codesList.appendChild(codeItem);
            });
        }
    } catch (error) {
        console.error('Error loading codes:', error);
    }
}

// Deactivate code

// Enhanced deactivateCode function with better error handling
async function deactivateCode(codeId) {
    if (!confirm('Are you sure you want to delete this registration code? This action cannot be undone.')) {
        return;
    }
    
    // Show loading
    const deleteBtn = event.target;
    const originalText = deleteBtn.innerHTML;
    deleteBtn.innerHTML = '<span class="loading-spinner" style="display:inline-block;width:12px;height:12px;border:2px solid #fff;border-top-color:transparent;border-radius:50%;animation:spin 1s linear infinite;"></span>';
    deleteBtn.disabled = true;
    
    try {
        // Create form data
        const formData = new FormData();
        formData.append('code_id', codeId);
        
        // Make the request
        const response = await fetch('ajax_deactivate_code.php', {
            method: 'POST',
            body: formData,
            headers: {
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        
        // Check if response is OK
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Parse response
        const result = await response.json();
        
        if (result.success) {
            showToast('Code deleted successfully!', 'success');
            
            // Find and remove the code item
            const codeItems = document.querySelectorAll('.code-item');
            codeItems.forEach(item => {
                if (item.querySelector('.code-delete').getAttribute('onclick').includes(codeId)) {
                    item.style.opacity = '0.5';
                    item.style.transform = 'translateX(-20px)';
                    setTimeout(() => item.remove(), 300);
                }
            });
            
            // If no items left, show message
            if (document.querySelectorAll('.code-item').length === 0) {
                document.getElementById('recentCodes').innerHTML = 
                    '<p class="text-center text-gray-500 py-8">No codes generated yet.</p>';
            }
        } else {
            showToast(result.message || 'Failed to delete code', 'error');
        }
        
    } catch (error) {
        console.error('Delete error details:', error);
        
        // More specific error messages
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showToast('Network error: Check if ajax_deactivate_code.php exists', 'error');
        } else if (error.message.includes('HTTP error')) {
            showToast('Server error occurred. Please check PHP error logs.', 'error');
        } else {
            showToast('Failed to delete: ' + error.message, 'error');
        }
    } finally {
        // Reset button
        deleteBtn.innerHTML = originalText;
        deleteBtn.disabled = false;
    }
}
    // Test function to check if AJAX is working
async function testAjax() {
    try {
        const response = await fetch('test_ajax.php');
        const result = await response.json();
        console.log('AJAX Test Result:', result);
        return result.success;
    } catch (error) {
        console.error('AJAX Test Failed:', error);
        return false;
    }
}

// Run test when dashboard loads
document.addEventListener('DOMContentLoaded', function() {
    testAjax().then(success => {
        if (!success) {
            console.warn('AJAX may not be working properly');
        }
    });
});
    // Debug function to check what's happening
function debugDeletion(codeId) {
    console.log('=== DEBUG DELETION ===');
    console.log('Code ID:', codeId);
    console.log('Current URL:', window.location.href);
    console.log('AJAX URL:', 'ajax_deactivate_code.php');
    
    // Check if file exists
    fetch('ajax_deactivate_code.php')
        .then(response => {
            console.log('File exists, status:', response.status);
            console.log('Response headers:', response.headers);
            return response.text();
        })
        .then(text => {
            console.log('Response text (first 200 chars):', text.substring(0, 200));
        })
        .catch(error => {
            console.error('File check failed:', error);
        });
    
    console.log('=== END DEBUG ===');
}


</script>
</body>
</html>