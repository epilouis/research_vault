<?php
require_once 'includes/security.php';
rv_start_session();

if (!isset($_SESSION['feedback_result'])) {
    header('Location: dashboard.php');
    exit;
}

$result = $_SESSION['feedback_result'];
$returnTo = $_SESSION['feedback_return_to'] ?? 'dashboard.php';
$allowedReturns = ['dashboard.php', 'all_researches.php'];
if (!in_array($returnTo, $allowedReturns, true)) {
    $returnTo = 'dashboard.php';
}

unset($_SESSION['feedback_result'], $_SESSION['feedback_return_to']);

$success = $result['success'] ?? false;
$message = $result['message'] ?? ($success ? 'Thank you for your feedback!' : 'Something went wrong.');

// Each line: text + whether it's an "important" moment
$lyrics = $success
    ? [
        ['text' => $message, 'important' => true],
        ['text' => 'Your voice matters.', 'important' => false],
        ['text' => 'Every rating you gave—', 'important' => false],
        ['text' => 'every word you wrote—', 'important' => false],
        ['text' => 'shapes what Research Vault becomes.', 'important' => false],
        ['text' => 'This is more than a website.', 'important' => false],
        ['text' => 'It is a shared record of curiosity,', 'important' => false],
        ['text' => 'built one study, one insight, one voice at a time.', 'important' => false],
        ['text' => 'Together, we build knowledge.', 'important' => true],
        ['text' => 'Thank you.', 'important' => true],
    ]
    : [
        ['text' => $message, 'important' => true],
        ['text' => 'That attempt did not go through.', 'important' => false],
        ['text' => 'Your voice still matters here.', 'important' => false],
        ['text' => 'Whenever you are ready, try again.', 'important' => false],
    ];
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark"> <!-- Defaulting to dark for optimal cinematic feel -->
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>Research Vault — Thank You</title>
    <style>
        /* ============================================================
           BASE THEME VARIABLES
           ============================================================ */
        :root {
            --primary-purple: #7C3AED;
            --secondary-purple: #8B5CF6;
            --light-purple: #A78BFA;
            --accent-yellow: #FBBF24;
            --secondary-yellow: #F59E0B;
            --dark-bg: #0F172A;
            --border-light: #E5E7EB;
            --border-dark: #374151;
            --shadow-light: rgba(0,0,0,0.1);
            --shadow-dark: rgba(0,0,0,0.3);
            --glow-purple: rgba(124, 58, 237, 0.25);
            --glow-gold: rgba(251, 191, 36, 0.2);
        }

        [data-theme="light"] {
            --bg-color: #FAFAFA;
            --card-bg: rgba(255, 255, 255, 0.4);
            --text-primary: #1F2937;
            --text-secondary: #6B7280;
            --border-color: rgba(229, 231, 235, 0.5);
            --shadow-color: var(--shadow-light);
            --glow-color: var(--glow-purple);
            --glow-strong: rgba(124, 58, 237, 0.35);
            --line-color: rgba(124, 58, 237, 0.18);
            --dust-color: rgba(124, 58, 237, 0.5);
            color-scheme: light;
        }

        [data-theme="dark"] {
            --bg-color: var(--dark-bg);
            --card-bg: rgba(30, 41, 59, 0.35);
            --text-primary: #F8FAFC;
            --text-secondary: #CBD5E1;
            --border-color: rgba(55, 65, 81, 0.5);
            --shadow-color: var(--shadow-dark);
            --glow-color: rgba(124, 58, 237, 0.32);
            --glow-strong: rgba(124, 58, 237, 0.55);
            --line-color: rgba(167, 139, 250, 0.22);
            --dust-color: rgba(251, 191, 36, 0.4);
            color-scheme: dark;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        html, body {
            height: 100%;
            overflow: hidden;
            font-family: 'Inter', 'Poppins', 'Segoe UI', sans-serif;
            background: var(--bg-color);
            color: var(--text-primary);
            transition: background 1.5s ease, color 1.5s ease;
            scrollbar-width: none;
        }

        /* ============================================================
           CINEMATIC BACKGROUND LAYERS
           ============================================================ */
        .bg-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 0;
            will-change: transform;
        }

        .bg-gradient {
            background:
                radial-gradient(ellipse at 28% 35%, var(--glow-color), transparent 55%),
                radial-gradient(ellipse at 74% 78%, var(--glow-gold), transparent 50%),
                var(--bg-color);
            transition: background 2s ease, filter 3s ease;
        }
        
        .bg-gradient.brighten {
            filter: brightness(1.3) saturate(1.2);
        }

        .bg-vignette {
            background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.2) 100%);
        }

        [data-theme="dark"] .bg-vignette {
            background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%);
        }

        /* Blurred gradient blobs */
        .blob {
            position: absolute;
            border-radius: 50%;
            filter: blur(70px);
            opacity: 0.15;
            animation: blobDrift 40s ease-in-out infinite;
        }
        .blob.b1 { width: 40vw; height: 40vw; background: var(--primary-purple); top: -10%; left: -5%; animation-duration: 46s; }
        .blob.b2 { width: 35vw; height: 35vw; background: var(--accent-yellow); bottom: -10%; right: -5%; animation-duration: 52s; animation-delay: -10s; }

        @keyframes blobDrift {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(40px, -30px) scale(1.1); }
        }

        /* Particles */
        .particle {
            position: absolute;
            border-radius: 50%;
            background: var(--dust-color);
            opacity: 0.1;
            will-change: transform, opacity;
            animation: floatParticle linear infinite;
        }
        @keyframes floatParticle {
            0% { transform: translate(0, 0) scale(1); opacity: 0; }
            20% { opacity: 0.15; }
            80% { opacity: 0.15; }
            100% { transform: translate(var(--dx), var(--dy)) scale(1.2); opacity: 0; }
        }

        /* Academic Icons */
        .paper-icon {
            position: absolute;
            font-size: 2rem;
            opacity: 0.05;
            animation: floatPaper linear infinite;
            will-change: transform;
        }
        @keyframes floatPaper {
            0% { transform: translate(0, 0) rotate(0deg); opacity: 0.03; }
            50% { transform: translate(20px, -40px) rotate(10deg); opacity: 0.07; }
            100% { transform: translate(0, 0) rotate(0deg); opacity: 0.03; }
        }

        /* Binary Data */
        .binary {
            position: absolute;
            font-family: monospace;
            font-size: 0.75rem;
            color: var(--text-secondary);
            opacity: 0.05;
            animation: floatParticle linear infinite;
        }

        /* SVG Network */
        #networkSvg {
            position: fixed;
            inset: 0;
            z-index: 1;
            pointer-events: none;
            opacity: 0.4;
        }
        #networkSvg line {
            stroke: var(--line-color);
            stroke-width: 1;
        }
        #networkSvg circle {
            fill: var(--primary-purple);
            opacity: 0.3;
        }

        /* Final Golden Bloom */
        .golden-glow-overlay {
            position: fixed;
            inset: 0;
            background: radial-gradient(ellipse at center, rgba(251,191,36,0.15), transparent 70%);
            pointer-events: none;
            z-index: 3;
            opacity: 0;
            transition: opacity 3s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* ============================================================
           MAIN CARD & LAYOUT
           ============================================================ */
        .stage {
            position: relative;
            z-index: 10;
            width: 100%;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem 1.5rem;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            will-change: transform;
        }

        .card {
            position: relative;
            width: 100%;
            background: var(--card-bg);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid var(--border-color);
            border-radius: 24px;
            padding: 4rem 2rem;
            box-shadow: 0 25px 70px var(--shadow-color), inset 0 0 40px rgba(255,255,255,0.02);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }

        /* ============================================================
           LYRIC ANIMATION SYSTEM
           ============================================================ */
        .lyrics-viewport {
            position: relative;
            width: 100%;
            height: 140px; /* Fixed height for consistent vertical centering */
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .lyric-sentence {
            position: absolute;
            width: 100%;
            text-align: center;
            opacity: 1;
            transform: translateY(0);
            pointer-events: none;
        }

        .lyric-word {
            display: inline-block;
            white-space: nowrap;
            margin: 0 0.15em;
        }

        .lyric-letter {
            display: inline-block;
            font-size: 1.8rem;
            font-weight: 400;
            letter-spacing: 0.04em;
            opacity: 0;
            transform: translateY(15px);
            color: var(--light-purple);
            text-shadow: 0 0 15px var(--primary-purple);
            transition: 
                opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                color 1s ease,
                text-shadow 1s ease;
        }

        .lyric-sentence.important .lyric-letter {
            font-size: 2.2rem;
            font-weight: 600;
        }

        /* When letter types in */
        .lyric-letter.visible {
            opacity: 1;
            transform: translateY(0);
            color: var(--text-primary);
            text-shadow: 0 0 10px var(--glow-color);
        }

        .lyric-sentence.important .lyric-letter.visible {
            color: var(--accent-yellow);
            text-shadow: 0 0 20px var(--glow-gold);
        }

        /* When sentence transitions out */
        .lyric-sentence.fade-up {
            opacity: 0;
            transform: translateY(-40px);
            filter: blur(6px);
            transition: 
                opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1),
                transform 1.5s cubic-bezier(0.4, 0, 0.2, 1),
                filter 1.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* ============================================================
           ENDING ACTIONS
           ============================================================ */
        .actions {
            position: absolute;
            bottom: -20px; /* Offset relative to the card */
            opacity: 0;
            transform: translateY(15px);
            transition: opacity 2s ease, transform 2s ease;
            pointer-events: none;
        }
        
        .actions.visible { 
            opacity: 1; 
            transform: translateY(0);
            pointer-events: auto;
        }

        .btn-glow {
            background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
            color: white;
            border: 1px solid rgba(255,255,255,0.1);
            padding: 1rem 3rem;
            border-radius: 60px;
            font-weight: 600;
            font-size: 1.05rem;
            letter-spacing: 0.05em;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            box-shadow: 0 10px 30px rgba(124, 58, 237, 0.3);
            transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease;
            animation: buttonPulse 4s ease-in-out infinite;
        }
        .btn-glow:hover {
            transform: translateY(-4px) scale(1.03);
            box-shadow: 0 15px 40px rgba(124, 58, 237, 0.5);
            background: linear-gradient(135deg, var(--secondary-purple), var(--primary-purple));
        }

        @keyframes buttonPulse {
            0%, 100% { box-shadow: 0 10px 30px rgba(124, 58, 237, 0.3); }
            50% { box-shadow: 0 10px 45px rgba(124, 58, 237, 0.6); }
        }

        /* ============================================================
           THEME TOGGLE
           ============================================================ */
        #themeToggle {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            z-index: 1000;
            background: var(--card-bg);
            backdrop-filter: blur(10px);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            width: 45px;
            height: 45px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1rem;
            transition: all 0.3s ease;
        }
        #themeToggle:hover {
            transform: scale(1.1);
            background: var(--primary-purple);
            color: white;
            border-color: transparent;
        }

        /* ============================================================
           RESPONSIVE
           ============================================================ */
        @media (max-width: 640px) {
            .card { padding: 3rem 1.5rem; }
            .lyrics-viewport { height: 180px; }
            .lyric-letter { font-size: 1.3rem; }
            .lyric-sentence.important .lyric-letter { font-size: 1.6rem; }
            .btn-glow { padding: 0.8rem 2rem; font-size: 0.95rem; }
        }

        @media (prefers-reduced-motion: reduce) {
            * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
            .stage, .bg-layer { transform: none !important; }
        }
    </style>
</head>
<body>
    <!-- ===== BACKGROUND LAYERS ===== -->
    <div class="bg-layer bg-gradient" id="bgGradient"></div>
    <div class="bg-layer bg-vignette"></div>

    <div class="bg-layer" id="blobLayer" style="z-index:1;">
        <div class="blob b1"></div>
        <div class="blob b2"></div>
    </div>

    <div id="particlesContainer" class="bg-layer" style="z-index:1;"></div>
    <div id="binaryContainer" class="bg-layer" style="z-index:1;"></div>

    <div class="bg-layer" id="iconLayer" style="z-index:2;">
        <div class="paper-icon" style="left:10%; top:15%; animation-duration:36s;">📄</div>
        <div class="paper-icon" style="left:80%; top:25%; font-size:2.4rem; animation-duration:29s;">📘</div>
        <div class="paper-icon" style="left:20%; top:75%; font-size:2.2rem; animation-duration:41s;">📑</div>
        <div class="paper-icon" style="left:75%; top:65%; animation-duration:33s;">🔬</div>
        <div class="paper-icon" style="left:40%; top:85%; font-size:2.6rem; animation-duration:38s;">📊</div>
    </div>

    <svg id="networkSvg"></svg>

    <div class="golden-glow-overlay" id="goldenGlow"></div>

    <!-- ===== MAIN CARD ===== -->
    <div class="stage" id="stage">
        <div class="card" id="card">
            <!-- Fixed viewport to keep text vertically stable while transitioning -->
            <div class="lyrics-viewport" id="lyricsViewport"></div>
            
            <div class="actions" id="actions">
                <a href="<?= htmlspecialchars($returnTo) ?>" class="btn-glow">
                    Return to <?= $returnTo === 'all_researches.php' ? 'All Researches' : 'Dashboard' ?>
                </a>
            </div>
        </div>
    </div>

    <button id="themeToggle" aria-label="Toggle theme">🌓</button>

    <script>
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const lyricsData = <?php echo json_encode($lyrics); ?>;
        
        // ---- Environment Setup ----
        function setupEnvironment() {
            // Particles
            const pContainer = document.getElementById('particlesContainer');
            for (let i = 0; i < 25; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                const size = 2 + Math.random() * 6;
                p.style.width = size + 'px';
                p.style.height = size + 'px';
                p.style.left = Math.random() * 100 + '%';
                p.style.top = Math.random() * 100 + '%';
                p.style.setProperty('--dx', (Math.random() - 0.5) * 150 + 'px');
                p.style.setProperty('--dy', (Math.random() - 0.5) * 150 + 'px');
                p.style.animationDuration = (20 + Math.random() * 40) + 's';
                p.style.animationDelay = -(Math.random() * 20) + 's';
                pContainer.appendChild(p);
            }

            // Binary
            const bContainer = document.getElementById('binaryContainer');
            const bits = ['0', '1', '10', '01'];
            for (let i = 0; i < 15; i++) {
                const b = document.createElement('div');
                b.className = 'binary';
                b.textContent = bits[Math.floor(Math.random() * bits.length)];
                b.style.left = Math.random() * 100 + '%';
                b.style.top = Math.random() * 100 + '%';
                b.style.setProperty('--dx', (Math.random() - 0.5) * 100 + 'px');
                b.style.setProperty('--dy', (Math.random() - 0.5) * 100 + 'px');
                b.style.animationDuration = (30 + Math.random() * 30) + 's';
                b.style.animationDelay = -(Math.random() * 15) + 's';
                bContainer.appendChild(b);
            }

            // Network Nodes
            const svg = document.getElementById('networkSvg');
            const NS = 'http://www.w3.org/2000/svg';
            function buildNetwork() {
                svg.innerHTML = '';
                svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
                const nodeCount = window.innerWidth < 640 ? 8 : 15;
                const points = Array.from({length: nodeCount}, () => ({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    r: 1.5 + Math.random() * 2
                }));

                points.forEach((p1, i) => {
                    points.slice(i + 1).forEach(p2 => {
                        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                        if (dist < 250) {
                            const line = document.createElementNS(NS, 'line');
                            line.setAttribute('x1', p1.x);
                            line.setAttribute('y1', p1.y);
                            line.setAttribute('x2', p2.x);
                            line.setAttribute('y2', p2.y);
                            svg.appendChild(line);
                        }
                    });
                    const circle = document.createElementNS(NS, 'circle');
                    circle.setAttribute('cx', p1.x);
                    circle.setAttribute('cy', p1.y);
                    circle.setAttribute('r', p1.r);
                    svg.appendChild(circle);
                });
            }
            buildNetwork();
            window.addEventListener('resize', buildNetwork);
        }

        // ---- Cinematic Camera ----
        function initCamera() {
            let mouseX = 0, mouseY = 0;
            window.addEventListener('mousemove', (e) => {
                mouseX = (e.clientX / window.innerWidth - 0.5);
                mouseY = (e.clientY / window.innerHeight - 0.5);
            });

            const stage = document.getElementById('stage');
            const blobs = document.getElementById('blobLayer');
            const icons = document.getElementById('iconLayer');

            function animate() {
                if (!reducedMotion) {
                    const time = Date.now();
                    // Slow breathing zoom on the main card
                    const zoom = 1 + 0.01 * Math.sin(time / 8000);
                    stage.style.transform = `scale(${zoom}) translate(${mouseX * 15}px, ${mouseY * 15}px)`;
                    
                    // Parallax backgrounds
                    blobs.style.transform = `translate(${mouseX * 30}px, ${mouseY * 30}px)`;
                    icons.style.transform = `translate(${mouseX * -25}px, ${mouseY * -25}px)`;
                }
                requestAnimationFrame(animate);
            }
            animate();
        }

        // ---- Lyrical Engine ----
        const viewport = document.getElementById('lyricsViewport');
        
        function typeSentence(item) {
            return new Promise(resolve => {
                const sentenceEl = document.createElement('div');
                sentenceEl.className = 'lyric-sentence' + (item.important ? ' important' : '');
                viewport.appendChild(sentenceEl);

                // Group into words to prevent mobile wrap breaking mid-word
                const words = item.text.split(' ');
                const allLetters = [];

                words.forEach((wordText, wIdx) => {
                    const wordEl = document.createElement('span');
                    wordEl.className = 'lyric-word';
                    
                    const letters = wordText.split('');
                    letters.forEach(char => {
                        const letterEl = document.createElement('span');
                        letterEl.className = 'lyric-letter';
                        letterEl.textContent = char;
                        wordEl.appendChild(letterEl);
                        allLetters.push(letterEl);
                    });

                    sentenceEl.appendChild(wordEl);
                });

                // Cinematic pacing calculation
                let totalTypingTime = 0;
                const totalLength = allLetters.length;

                allLetters.forEach((letterEl, index) => {
                    // Easing rhythm: typing speeds up slightly in the middle of a sentence
                    const progress = index / totalLength;
                    const speedCurve = Math.sin(progress * Math.PI); // 0 at ends, 1 in middle
                    
                    // Base 65ms, minus up to 35ms in the middle (faster)
                    const letterDelay = reducedMotion ? 0 : 65 - (speedCurve * 35);
                    
                    setTimeout(() => {
                        letterEl.classList.add('visible');
                    }, totalTypingTime);
                    
                    totalTypingTime += letterDelay;
                });

                // Calculate hold duration dynamically based on sentence length
                // Short sentences linger longer for emotional impact
                const baseHold = Math.max(1800, 3500 - (totalLength * 30)); 
                const importanceMultiplier = item.important ? 1200 : 0;
                const holdTime = totalTypingTime + (reducedMotion ? 1000 : baseHold + importanceMultiplier);

                setTimeout(() => {
                    // Trigger the fade up/out transition
                    if (!reducedMotion) sentenceEl.classList.add('fade-up');
                    
                    // Allow the fade transition to almost finish before starting the next line
                    setTimeout(() => {
                        resolve();
                        // Clean up DOM after transition fully completes
                        setTimeout(() => sentenceEl.remove(), 2000); 
                    }, reducedMotion ? 0 : 1000);
                    
                }, holdTime);
            });
        }

        async function startCinematicSequence() {
            // Initial breathing room before first lyric
            await new Promise(r => setTimeout(r, reducedMotion ? 0 : 800));

            for (let i = 0; i < lyricsData.length; i++) {
                await typeSentence(lyricsData[i]);
            }

            // Final Scene
            setTimeout(() => {
                document.getElementById('goldenGlow').style.opacity = '1';
                document.getElementById('bgGradient').classList.add('brighten');
                document.getElementById('actions').classList.add('visible');
            }, reducedMotion ? 0 : 1500);
        }

        // ---- Theme Manager ----
        const themeToggle = document.getElementById('themeToggle');
        // Check local storage, default to Dark for the cinematic vibe
        let currentTheme = localStorage.getItem('rv_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

        themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('rv_theme', currentTheme);
            themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            setupEnvironment();
            initCamera();
            startCinematicSequence();
        });
    </script>
</body>
</html> 
