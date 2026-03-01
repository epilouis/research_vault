<?php

require_once 'includes/auth-check.php';

// Get file path and DOI from URL
$file = isset($_GET['file']) ? urldecode($_GET['file']) : '';
$doi = isset($_GET['doi']) ? urldecode($_GET['doi']) : '';

// Validate file exists
if (empty($file) || !file_exists($file)) {
    die('PDF file not found.');
}

// Ensure the file is within the uploads directory (security check)
$uploads_dir = realpath('uploads');
$file_path = realpath($file);

if (strpos($file_path, $uploads_dir) !== 0) {
    die('Access denied. Invalid file path.');
}

// Set page title with DOI
$pageTitle = 'View PDF - ' . htmlspecialchars($doi);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background: #f0f0f0;
        }
        
        .header {
            background: linear-gradient(135deg, #7C3AED, #A78BFA);
            color: white;
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .header-title {
            font-size: 1.2rem;
            font-weight: bold;
        }
        
        .doi-info {
            background: rgba(255,255,255,0.2);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .pdf-container {
            width: 100%;
            height: calc(100vh - 70px);
        }
        
        .back-btn {
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            margin-right: 1rem;
        }
        
        .back-btn:hover {
            background: rgba(255,255,255,0.3);
        }
        
        iframe {
            width: 100%;
            height: 100%;
            border: none;
        }
        
        .mobile-controls {
            display: none;
            padding: 1rem;
            background: white;
            text-align: center;
            border-top: 1px solid #ddd;
        }
        
        @media (max-width: 768px) {
            .header {
                flex-direction: column;
                gap: 0.5rem;
                text-align: center;
            }
            
            .mobile-controls {
                display: block;
            }
            
            .doi-info {
                font-size: 0.8rem;
                padding: 0.4rem 0.8rem;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div>
            <a href="research.php?doi=<?php echo urlencode($doi); ?>" class="back-btn">← Back to Research</a>
            <span class="header-title">ResearchVault PDF Viewer</span>
        </div>
        <div class="doi-info">
            DOI: <?php echo htmlspecialchars($doi); ?>
        </div>
    </div>
    
    <div class="pdf-container">
        <iframe src="<?php echo htmlspecialchars($file); ?>#toolbar=1&navpanes=1&scrollbar=1" 
                title="PDF Viewer - DOI: <?php echo htmlspecialchars($doi); ?>">
            Your browser does not support PDF viewing. 
            <a href="<?php echo htmlspecialchars($file); ?>" download>Download PDF instead</a>
        </iframe>
    </div>
    
    <div class="mobile-controls">
        <a href="research.php?doi=<?php echo urlencode($doi); ?>" class="back-btn" style="color: #7C3AED; background: #f0f0f0;">
            ← Back to Research Details
        </a>
    </div>
    
    <script>
        // Update browser history with DOI
        if (window.history.replaceState) {
            const newUrl = window.location.protocol + "//" + window.location.host + 
                          window.location.pathname + "?file=<?php echo urlencode($file); ?>&doi=<?php echo urlencode($doi); ?>";
            window.history.replaceState({path: newUrl}, '', newUrl);
        }
        
        // Add DOI to page title for better browser tab identification
        document.title = "PDF: <?php echo htmlspecialchars($doi); ?> - ResearchVault";
        
        // Handle PDF loading errors
        document.querySelector('iframe').addEventListener('load', function() {
            try {
                // Try to access iframe content to check if PDF loaded
                const iframeDoc = this.contentDocument || this.contentWindow.document;
                if (iframeDoc.body.innerHTML.includes('PDF')) {
                    console.log('PDF loaded successfully');
                }
            } catch (e) {
                console.log('PDF viewer loaded');
            }
        });
    </script>
</body>
</html>