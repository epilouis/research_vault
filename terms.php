<?php
// terms.php - Terms and Conditions Page
error_reporting(E_ALL);
ini_set('display_errors', 0);

require_once 'includes/security.php';
rv_start_session();

$page_title = "Terms and Conditions - ResearchVault";
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $page_title; ?></title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&amp;family=Inter:wght@300;400;500;600;700&amp;display=swap">
<style>
:root {
            --primary-purple: #8B5CF6;
            --deep-purple: #6D28D9;
            --vibrant-yellow: #FBBF24;
            --dark-bg: #0F0F1F;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a2e 50%, #16213e 100%);
            background-attachment: fixed;
            color: #e2e8f0;
            line-height: 1.6;
        }

        .glass-card {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(25px);
            border-radius: 1.5rem;
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 2.5rem;
            box-shadow: 0 20px 40px rgba(139, 92, 246, 0.2);
        }

        .terms-header {
            background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
        }

        .section-title {
            color: var(--vibrant-yellow);
            font-weight: 700;
            margin-top: 2rem;
            margin-bottom: 1rem;
            border-left: 4px solid var(--primary-purple);
            padding-left: 1rem;
        }

        .terms-content {
            max-height: 500px;
            overflow-y: auto;
            padding-right: 1rem;
        }

        .terms-content::-webkit-scrollbar {
            width: 8px;
        }

        .terms-content::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
        }

        .terms-content::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, var(--vibrant-yellow), var(--primary-purple));
            border-radius: 4px;
        }

        .btn-primary {
            background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.75rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
        }

        .back-link {
            color: var(--vibrant-yellow);
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 2rem;
            cursor: pointer;
            background: rgba(139, 92, 246, 0.1);
            padding: 0.75rem 1.25rem;
            border-radius: 0.75rem;
            border: 1px solid rgba(139, 92, 246, 0.3);
            transition: all 0.3s ease;
        }

        .back-link:hover {
            color: #FFD700;
            background: rgba(139, 92, 246, 0.2);
            border-color: var(--vibrant-yellow);
            transform: translateX(-5px);
        }

        .window-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            gap: 1rem;
        }

        .close-btn {
            background: linear-gradient(135deg, #EF4444, #DC2626);
            color: white;
            border: none;
            padding: 0.75rem 1.25rem;
            border-radius: 0.75rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }

        .close-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(239, 68, 68, 0.4);
        }

        .button-group {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
            flex-wrap: wrap;
        }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body class="min-h-screen">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
        <div class="window-controls">
            <div onclick="closeWindow()" class="back-link">
                <i class="fas fa-times"></i> Close Window
            </div>
            <button onclick="printTerms()" class="close-btn">
                <i class="fas fa-print"></i> Print Terms
            </button>
        </div>

        <div class="glass-card">
            <h1 class="terms-header text-center">Terms and Conditions</h1>
            <p class="text-center text-gray-300 mb-6">Last Updated: <?php echo date('F d, Y'); ?></p>

            <div class="terms-content mb-8">
                <div class="mb-6">
                    <h3 class="section-title">1. Acceptance of Terms</h3>
                    <p>By accessing and using ResearchVault, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our platform.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">2. User Accounts</h3>
                    <p>2.1. You must provide accurate and complete information during registration.<br>
                    2.2. You are responsible for maintaining the confidentiality of your account credentials.<br>
                    2.3. You must notify us immediately of any unauthorized use of your account.<br>
                    2.4. LRN (Learner Reference Number) verification is required for student accounts.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">3. Academic Integrity</h3>
                    <p>3.1. All research papers and materials must be original work or properly cited.<br>
                    3.2. Plagiarism is strictly prohibited and may result in account suspension.<br>
                    3.3. You agree to follow your institution's academic integrity policies.<br>
                    3.4. ResearchVault is a tool for organization and management, not for academic dishonesty.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">4. Content Guidelines</h3>
                    <p>4.1. You retain ownership of your research content.<br>
                    4.2. By uploading content, you grant ResearchVault a license to store and display it.<br>
                    4.3. Prohibited content includes: offensive material, copyrighted works without permission, malware, or any illegal content.<br>
                    4.4. ResearchVault reserves the right to remove any content that violates these terms.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">5. Privacy and Data Protection</h3>
                    <p>5.1. We collect personal data as outlined in our Privacy Policy.<br>
                    5.2. Student data is protected in accordance with educational data protection laws.<br>
                    5.3. Your research content is stored securely and access is limited.<br>
                    5.4. We do not sell your personal data to third parties.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">6. Institutional Use</h3>
                    <p>6.1. Luis Y. Ferrer Jr. Senior High School administrators have access to aggregate usage data.<br>
                    6.2. Faculty members may view student submissions for academic purposes.<br>
                    6.3. The institution may set additional guidelines for platform usage.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">7. Account Termination</h3>
                    <p>7.1. We reserve the right to suspend or terminate accounts that violate these terms.<br>
                    7.2. Upon graduation or leaving the institution, accounts may be archived.<br>
                    7.3. You may request account deletion, which will remove personal data while retaining anonymized research data for institutional records.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">8. Limitation of Liability</h3>
                    <p>8.1. ResearchVault is provided "as is" without warranties of any kind.<br>
                    8.2. We are not liable for any academic consequences of platform usage.<br>
                    8.3. We are not responsible for lost data due to user error or technical issues.<br>
                    8.4. Maximum liability is limited to the fees paid for the service (if any).</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">9. Changes to Terms</h3>
                    <p>9.1. We may update these Terms and Conditions periodically.<br>
                    9.2. Continued use after changes constitutes acceptance of new terms.<br>
                    9.3. Significant changes will be notified via email or platform announcement.</p>
                </div>

                <div class="mb-6">
                    <h3 class="section-title">10. Governing Law</h3>
                    <p>10.1. These terms are governed by the laws of the Republic of the Philippines.<br>
                    10.2. Any disputes shall be resolved in the courts of General Trias, Cavite.<br>
                    10.3. For student users, institutional policies take precedence where applicable.</p>
                </div>
            </div>

            <div class="button-group">
                <button onclick="closeWindow()" class="btn-primary">
                    <i class="fas fa-times mr-2"></i>Close Window
                </button>
                <button onclick="printTerms()" class="close-btn">
                    <i class="fas fa-print mr-2"></i>Print Terms
                </button>
                <button onclick="agreeAndClose()" class="btn-primary" style="background: linear-gradient(135deg, #10B981, #059669);">
                    <i class="fas fa-check-circle mr-2"></i>I Agree & Close
                </button>
            </div>
            
            <div class="text-center mt-6">
                <p class="text-gray-300 mb-4">By using ResearchVault, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
            </div>
        </div>

        <div class="text-center mt-8 text-gray-400 text-sm">
            <p>ResearchVault - Luis Y. Ferrer Jr. Senior High School</p>
            <p>For questions: <a href="contact_admin.php" class="text-yellow-400 hover:text-yellow-300">Contact Administrator</a></p>
        </div>
    </div>

    <script>
        // Function to close the current window/tab
        function closeWindow() {
            // Check if this window was opened by a script (popup)
            if (window.opener && !window.opener.closed) {
                // Notify parent window that terms were viewed (optional)
                try {
                    window.opener.postMessage('termsClosed', '*');
                } catch (e) {
                    console.log('Could not send message to opener');
                }
            }
            
            // Try to close the window
            try {
                window.close();
            } catch (e) {
                // If window.close() fails (some browsers restrict this for tabs not opened by script)
                // Try alternative methods
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    // If we can't go back, show a message
                    alert('You can now close this window/tab manually.');
                    
                    // Try to redirect to a blank page (as a last resort)
                    setTimeout(function() {
                        window.location.href = 'about:blank';
                    }, 100);
                }
            }
        }

        // Function for "I Agree & Close" button
        function agreeAndClose() {
            // Notify parent window that terms were accepted
            if (window.opener && !window.opener.closed) {
                try {
                    window.opener.postMessage('termsAgreed', '*');
                } catch (e) {
                    console.log('Could not send message to opener');
                }
            }
            
            // Close the window
            closeWindow();
        }

        // Print functionality
        function printTerms() {
            window.print();
        }

        // Listen for messages from parent window (optional)
        window.addEventListener('message', function(event) {
            if (event.data === 'closeTerms') {
                closeWindow();
            }
        });

        // Add keyboard shortcut (Esc key to close)
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeWindow();
            }
        });

        // Make the "Close Window" link work
        document.querySelector('.back-link').addEventListener('click', closeWindow);
        
        // Also make the "I Understand" button in the center work
        document.querySelector('.btn-primary[onclick*="closeWindow"]')?.addEventListener('click', closeWindow);
        
        // Make the "I Agree & Close" button work
        document.querySelector('.btn-primary[onclick*="agreeAndClose"]')?.addEventListener('click', agreeAndClose);
        
        // Make the "Print Terms" button work
        document.querySelector('.close-btn[onclick*="printTerms"]')?.addEventListener('click', printTerms);
    </script>
</body>
</html>
