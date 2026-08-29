<?php
require_once __DIR__ . '/autoload.php';
require_once __DIR__ . '/http.php';

/**
 * Small dependency container. It keeps construction in one place without
 * introducing a framework or changing existing public routes.
 */
function rv_app(mysqli $conn): array
{
    static $containers = [];
    $key = spl_object_hash($conn);
    if (isset($containers[$key])) return $containers[$key];

    $researchRepository = new RvResearchRepository($conn);
    $userRepository = new RvUserRepository($conn);
    $commentRepository = new RvCommentRepository($conn);
    $ratingRepository = new RvRatingRepository($conn);
    $submissionRepository = new RvSubmissionRepository($conn);
    $reportRepository = new RvReportRepository($conn);
    $dashboardRepository = new RvDashboardRepository($conn);

    $commentService = new RvCommentService($commentRepository, $researchRepository);
    $ratingService = new RvRatingService($ratingRepository, $researchRepository);
    $researchService = new RvResearchService(
        $researchRepository,
        $userRepository,
        $ratingService,
        $commentService
    );
    $uploadService = new RvUploadService($researchRepository);
    $submissionService = new RvSubmissionService($submissionRepository);
    $moderationService = new RvModerationService($reportRepository, $commentService);

    return $containers[$key] = [
        'repositories' => [
            'research' => $researchRepository,
            'user' => $userRepository,
            'comment' => $commentRepository,
            'rating' => $ratingRepository,
            'submission' => $submissionRepository,
            'report' => $reportRepository,
            'dashboard' => $dashboardRepository,
        ],
        'services' => [
            'research' => $researchService,
            'comment' => $commentService,
            'rating' => $ratingService,
            'upload' => $uploadService,
            'submission' => $submissionService,
            'moderation' => $moderationService,
        ],
        'controllers' => [
            'research' => new RvResearchController($researchService, $ratingService, $commentService),
            'comment' => new RvCommentController($commentService, $researchRepository, $userRepository),
            'rating' => new RvRatingController($ratingService),
            'upload' => new RvUploadController($uploadService),
            'submission' => new RvSubmissionController($submissionService),
        ],
    ];
}
