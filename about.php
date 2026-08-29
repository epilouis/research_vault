<?php
require_once 'includes/auth-check.php';

$fullName = trim(
    (string)($user['first_name'] ?? '') . ' ' .
    (!empty($user['middle_name']) ? (string)$user['middle_name'] . ' ' : '') .
    (string)($user['last_name'] ?? '')
);
if ($fullName === '') {
    $fullName = (string)($user['email'] ?? 'ResearchVault user');
}

function rv_about_count(mysqli $conn, string $sql): int {
    try {
        $result = $conn->query($sql);
        if (!$result) return 0;
        $row = $result->fetch_row();
        $result->free();
        return (int)($row[0] ?? 0);
    } catch (Throwable $e) {
        error_log('About page metric failed: ' . $e->getMessage());
        return 0;
    }
}

function rv_about_initials(string $name): string {
    $parts = preg_split('/\s+/', trim($name)) ?: [];
    $initials = '';
    foreach (array_slice($parts, 0, 2) as $part) {
        if ($part !== '') $initials .= mb_strtoupper(mb_substr($part, 0, 1));
    }
    return $initials !== '' ? $initials : 'RV';
}

$totalResearch = rv_about_count($conn, 'SELECT COUNT(*) FROM researches');
$totalStudents = rv_about_count($conn, "SELECT COUNT(*) FROM users WHERE role = 'student'");
$totalEducators = rv_about_count($conn, "SELECT COUNT(*) FROM users WHERE role = 'admin'");

$developers = [
    [
        'name' => 'Epi Louis Badilla',
        'role' => 'Lead Developer',
        'image' => 'about photo/E.jfif',
        'description' => 'Backend development, database design, authentication, research workflows, and platform architecture.'
    ],
    [
        'name' => 'Joelin Caponpon',
        'role' => 'Document Specialist',
        'image' => 'about photo/C.jpg',
        'description' => 'Research document organization, paper formatting, content review, and academic presentation support.'
    ],
];

$mentors = [
    [
        'name' => 'Janet Dasalla',
        'first_name' => 'Janet',
        'last_name' => 'Dasalla',
        'role' => 'Research Adviser',
        'category' => 'Research mentorship',
        'icon' => 'fa-book-open-reader',
        'image' => 'about photo/J.jfif',
    ],
    [
        'name' => 'Jenevie Arimbuyutan',
        'first_name' => 'Jenevie',
        'last_name' => 'Arimbuyutan',
        'role' => 'SGH Research Department',
        'category' => 'Research mentorship',
        'icon' => 'fa-microscope',
        'image' => 'about photo/A.jpg',
    ],
    [
        'name' => 'Zander Allen Flores',
        'first_name' => 'Zander Allen',
        'last_name' => 'Flores',
        'role' => 'Programming Adviser',
        'category' => 'Technical guidance',
        'icon' => 'fa-code',
        'image' => 'about photo/P.jfif',
    ],
    [
        'name' => 'Sally Genuino',
        'first_name' => 'Sally',
        'last_name' => 'Genuino',
        'role' => 'School Principal',
        'category' => 'School leadership',
        'icon' => 'fa-school',
        'image' => 'about photo/S.jfif',
    ],
];

function rv_about_person_image(mysqli $conn, array $person): ?string {
    $configured = (string)($person['image'] ?? '');
    if ($configured !== '' && is_file(__DIR__ . '/' . $configured)) {
        return $configured;
    }

    $first = trim((string)($person['first_name'] ?? ''));
    $last = trim((string)($person['last_name'] ?? ''));
    if ($first === '' || $last === '') return null;

    try {
        $stmt = $conn->prepare('SELECT profile_pic FROM users WHERE first_name = ? AND last_name = ? AND profile_pic IS NOT NULL AND profile_pic <> ? LIMIT 1');
        if (!$stmt) return null;
        $empty = '';
        $stmt->bind_param('sss', $first, $last, $empty);
        $stmt->execute();
        $stmt->bind_result($profilePic);
        $found = $stmt->fetch();
        $stmt->close();
        if (!$found) return null;

        $profilePic = basename((string)$profilePic);
        if ($profilePic === '' || $profilePic === 'default.png') return null;
        $relative = 'uploads/' . $profilePic;
        return is_file(__DIR__ . '/' . $relative) ? $relative : null;
    } catch (Throwable $e) {
        error_log('About mentor image lookup failed: ' . $e->getMessage());
        return null;
    }
}
?>
<!doctype html>
<html lang="en">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — About</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="assets/css/about-modern.css?v=10">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<?php include 'includes/sidebar.php'; ?>

<main class="right-panel about-main about-master-page" id="main-content">
    <section class="about-master-scroll" id="aboutMasterScroll" aria-label="ResearchVault story">
        <div class="about-master-stage" id="aboutMasterStage">
            <div class="about-master-chrome">
                <div class="about-master-brand">
                    <span class="about-master-brand-mark"><i class="fa-solid fa-vault"></i></span>
                    <div><small>Inside ResearchVault</small><strong>About the platform</strong></div>
                </div>
                <div class="about-master-viewer"><i class="fa-regular fa-user"></i><span>Viewing as</span><strong><?= htmlspecialchars($fullName, ENT_QUOTES, 'UTF-8') ?></strong></div>
            </div>

            <div class="about-master-progress" aria-hidden="true"><span id="aboutMasterProgress"></span></div>
            <div class="about-master-counter" id="aboutMasterCounter">01 / 08</div>

            <nav class="about-master-dots" aria-label="About story chapters">
                <button type="button" data-master-jump="0.02" aria-label="ResearchVault introduction"><span></span><b>Intro</b></button>
                <button type="button" data-master-jump="0.18" aria-label="Unlock the Vault"><span></span><b>Vault</b></button>
                <button type="button" data-master-jump="0.35" aria-label="Purpose"><span></span><b>Purpose</b></button>
                <button type="button" data-master-jump="0.52" aria-label="Research mentors"><span></span><b>Mentors</b></button>
                <button type="button" data-master-jump="0.67" aria-label="Development team"><span></span><b>Team</b></button>
                <button type="button" data-master-jump="0.78" aria-label="Creator"><span></span><b>Creator</b></button>
                <button type="button" data-master-jump="0.88" aria-label="Technology"><span></span><b>Technology</b></button>
                <button type="button" data-master-jump="0.98" aria-label="End of story"><span></span><b>Enter</b></button>
            </nav>

            <article class="about-master-scene scene-intro is-active" data-master-scene="intro" aria-hidden="false">
                <div class="master-bg master-bg-grid" aria-hidden="true"></div>
                <div class="master-orb orb-purple" aria-hidden="true"></div>
                <div class="master-orb orb-gold" aria-hidden="true"></div>
                <div class="master-intro-copy">
                    <span class="master-eyebrow"><i class="fa-solid fa-vault"></i> ResearchVault · Luis Y. Ferrer Jr. SHS</span>
                    <h1>Research should keep moving <em>after submission day.</em></h1>
                    <p>ResearchVault preserves previous student studies so the next researcher can discover what came before, understand what remains unanswered, and begin from a stronger foundation.</p>
                    <div class="master-scroll-cue"><span></span> Scroll to move through the story</div>
                </div>
                <div class="master-stat-row" aria-label="Platform statistics">
                    <article><strong><?= number_format($totalResearch) ?></strong><span>Research papers</span></article>
                    <article><strong><?= number_format($totalStudents) ?></strong><span>Students</span></article>
                    <article><strong><?= number_format($totalEducators) ?></strong><span>Educators</span></article>
                </div>
            </article>

            <article class="about-master-scene scene-vault" data-master-scene="vault" aria-hidden="true">
                <div class="master-paper-wall" aria-hidden="true">
                    <?php for ($i = 1; $i <= 4; $i++): ?>
                        <figure class="master-paper master-paper-<?= $i ?>"><img src="assets/media/about-cinematic/research-<?= $i ?>.webp" alt="" decoding="async"></figure>
                    <?php endfor; ?>
                </div>
                <div class="master-vault-shade" aria-hidden="true"></div>
                <div class="master-vault-word" id="masterVaultWord" aria-hidden="true">VAULT</div>
                <div class="master-scene-copy master-copy-bottom">
                    <span class="master-scene-number">02 · Unlock the Vault</span>
                    <h2>Completed research becomes an archive—<em>not a forgotten file.</em></h2>
                    <p>One repository. Searchable metadata. Previous studies ready to be discovered again.</p>
                </div>
            </article>

            <article class="about-master-scene scene-purpose" data-master-scene="purpose" aria-hidden="true">
                <div class="master-purpose-photo" aria-hidden="true"><img src="uploads/award_winners/winner_09a46307657d7cd70810cb6839dcde6a.jpg" alt="" decoding="async"></div>
                <div class="master-purpose-shade" aria-hidden="true"></div>
                <div class="master-purpose-layout">
                    <div class="master-purpose-copy">
                        <span class="master-scene-number">03 · The Purpose</span>
                        <h2>Past research should not disappear when students graduate.</h2>
                        <p>ResearchVault keeps completed student studies accessible, searchable, useful, and responsibly protected for the school community that comes next.</p>
                    </div>
                    <div class="master-purpose-grid">
                        <article><span>01</span><i class="fa-solid fa-box-archive"></i><h3>Preserve</h3><p>Keep approved student studies in one organized repository.</p></article>
                        <article><span>02</span><i class="fa-solid fa-magnifying-glass"></i><h3>Discover</h3><p>Make previous studies easier to find through search and metadata.</p></article>
                        <article><span>03</span><i class="fa-solid fa-lightbulb"></i><h3>Build Upon</h3><p>Use prior work as a stronger starting point for new research.</p></article>
                        <article><span>04</span><i class="fa-solid fa-shield-halved"></i><h3>Protect</h3><p>Keep access accountable through verified roles and workflows.</p></article>
                    </div>
                </div>
            </article>

            <article class="about-master-scene scene-mentors" data-master-scene="mentors" aria-hidden="true">
                <div class="master-scene-header">
                    <span class="master-scene-number">04 · Research Mentors</span>
                    <h2>Technology carries the archive. <em>Mentorship keeps its purpose academic.</em></h2>
                    <p>Every mentor receives equal visual weight because ResearchVault sits inside a wider research, technical, and school-support environment.</p>
                </div>
                <div class="master-mentor-grid">
                    <?php foreach ($mentors as $index => $mentor): ?>
                        <?php $mentorImage = rv_about_person_image($conn, $mentor); ?>
                        <article class="master-mentor-card">
                            <div class="master-mentor-photo">
                                <?php if ($mentorImage !== null): ?>
                                    <img src="<?= htmlspecialchars($mentorImage, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($mentor['name'], ENT_QUOTES, 'UTF-8') ?>" loading="lazy" decoding="async">
                                <?php else: ?>
                                    <div class="master-mentor-fallback"><?= htmlspecialchars(rv_about_initials($mentor['name']), ENT_QUOTES, 'UTF-8') ?></div>
                                <?php endif; ?>
                            </div>
                            <div class="master-mentor-copy">
                                <div><span><?= str_pad((string)($index + 1), 2, '0', STR_PAD_LEFT) ?></span><i class="fa-solid <?= htmlspecialchars($mentor['icon'], ENT_QUOTES, 'UTF-8') ?>"></i></div>
                                <h3><?= htmlspecialchars($mentor['name'], ENT_QUOTES, 'UTF-8') ?></h3>
                                <p><?= htmlspecialchars($mentor['role'], ENT_QUOTES, 'UTF-8') ?></p>
                                <small><?= htmlspecialchars($mentor['category'], ENT_QUOTES, 'UTF-8') ?></small>
                            </div>
                        </article>
                    <?php endforeach; ?>
                </div>
            </article>

            <article class="about-master-scene scene-team" data-master-scene="team" aria-hidden="true">
                <div class="master-scene-header">
                    <span class="master-scene-number">05 · Development Team</span>
                    <h2>A small team shaping a system around <em>real school research.</em></h2>
                    <p>The platform combines software engineering with document organization and academic workflow awareness.</p>
                </div>
                <div class="master-team-grid">
                    <?php foreach ($developers as $index => $member): ?>
                        <?php $hasImage = is_file(__DIR__ . '/' . $member['image']); ?>
                        <article class="master-team-card">
                            <div class="master-team-visual">
                                <?php if ($hasImage): ?>
                                    <img src="<?= htmlspecialchars($member['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($member['name'], ENT_QUOTES, 'UTF-8') ?>" loading="lazy" decoding="async">
                                <?php else: ?>
                                    <div class="master-team-fallback"><?= htmlspecialchars(rv_about_initials($member['name']), ENT_QUOTES, 'UTF-8') ?></div>
                                <?php endif; ?>
                            </div>
                            <div class="master-team-copy"><span><?= htmlspecialchars($member['role'], ENT_QUOTES, 'UTF-8') ?></span><h3><?= htmlspecialchars($member['name'], ENT_QUOTES, 'UTF-8') ?></h3><p><?= htmlspecialchars($member['description'], ENT_QUOTES, 'UTF-8') ?></p></div>
                        </article>
                    <?php endforeach; ?>
                </div>
            </article>

            <article class="about-master-scene scene-creator" data-master-scene="creator" aria-hidden="true">
                <div class="master-creator-layout">
                    <div class="master-creator-visual">
                        <?php if (is_file(__DIR__ . '/pfp.jpg')): ?>
                            <img src="pfp.jpg" alt="Epi Louis Badilla" loading="lazy" decoding="async">
                        <?php else: ?>
                            <div class="master-creator-fallback">EB</div>
                        <?php endif; ?>
                        <span><i class="fa-solid fa-code"></i></span>
                    </div>
                    <div class="master-creator-copy">
                        <span class="master-scene-number">06 · Platform Creator</span>
                        <h2>Epi Louis Badilla</h2>
                        <p class="master-creator-role">Lead Developer &amp; Founder</p>
                        <p>ResearchVault was designed as a practical school system: a place where research can be preserved, found again, reviewed responsibly, and used as a foundation for the next generation of student work.</p>
                        <div class="master-chip-row"><span>PHP</span><span>MySQL</span><span>Security</span><span>Research UX</span><span>AI retrieval</span></div>
                    </div>
                </div>
            </article>

            <article class="about-master-scene scene-tech" data-master-scene="tech" aria-hidden="true">
                <div class="master-scene-header">
                    <span class="master-scene-number">07 · Under the Hood</span>
                    <h2>A straightforward stack built for <em>school deployment.</em></h2>
                    <p>ResearchVault favors maintainability, compatibility, and tools that work on ordinary PHP/XAMPP hosting.</p>
                </div>
                <div class="master-tech-grid">
                    <article><i class="fa-solid fa-display"></i><div><span>Frontend</span><h3>HTML · CSS · JavaScript</h3><p>Responsive interfaces, shared design tokens, and focused interactions.</p></div></article>
                    <article><i class="fa-solid fa-server"></i><div><span>Backend</span><h3>PHP · Apache</h3><p>Server-rendered workflows designed for XAMPP and standard PHP hosting.</p></div></article>
                    <article><i class="fa-solid fa-database"></i><div><span>Data</span><h3>MySQL · phpMyAdmin</h3><p>Structured research metadata, accounts, submissions, and transactional workflows.</p></div></article>
                    <article><i class="fa-solid fa-brain"></i><div><span>Research intelligence</span><h3>Search · Retrieval · AI</h3><p>Research-focused discovery that helps users locate relevant prior studies.</p></div></article>
                </div>
            </article>

            <article class="about-master-scene scene-final" data-master-scene="final" aria-hidden="true">
                <div class="master-final-rings" aria-hidden="true"><span></span><span></span><span></span></div>
                <div class="master-final-copy">
                    <span class="master-scene-number">08 · ResearchVault</span>
                    <h2>Preserve what was learned.<br><em>Build what comes next.</em></h2>
                    <p>Luis Y. Ferrer Jr. Senior High School · Empowering Research Excellence</p>
                    <div class="master-final-actions">
                        <a href="all_researches.php" class="master-primary-action"><i class="fa-solid fa-magnifying-glass"></i> Explore Research</a>
                        <a href="dashboard.php" class="master-secondary-action"><i class="fa-solid fa-arrow-left"></i> Back to Dashboard</a>
                    </div>
                </div>
            </article>
        </div>
    </section>
</main>

<script src="assets/js/about-modern.js?v=10" defer></script>
</body>
</html>
