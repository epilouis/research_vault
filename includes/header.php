<?php


// Set default page title if not defined
if (!isset($pageTitle)) {
    $pageTitle = 'ResearchVault';
}

// Set current page for sidebar highlighting
if (!isset($currentPageFile)) {
    $currentPageFile = basename($_SERVER['PHP_SELF']);
}

// Prevent any accidental output
ob_start();
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light dark">
<title>ResearchVault — <?php echo $pageTitle ?? 'Dashboard'; ?></title>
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
.toast.info {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.chart-container {
    position: relative;
}

#yearChart {
    cursor: pointer;
}

#yearChart:hover {
    cursor: crosshair;
}

/* Add smooth transitions for chart elements */
.bar-animation {
    animation: growBar 1s ease-out forwards;
}

@keyframes growBar {
    from {
        transform: scaleY(0);
        transform-origin: bottom;
    }
    to {
        transform: scaleY(1);
    }
}

/* Responsive adjustments */
@media (max-width: 640px) {
    .chart-container {
        padding: 1rem;
    }
    
    #yearChart {
        max-height: 200px;
    }
}
</style>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
    🌓
</button>

<div class="app-container">