<?php
/** Lightweight class loader for the plain-PHP Phase 2 application layer. */
spl_autoload_register(static function (string $class): void {
    $map = [
        'RvResearchRepository' => __DIR__ . '/repositories/ResearchRepository.php',
        'RvUserRepository' => __DIR__ . '/repositories/UserRepository.php',
        'RvCommentRepository' => __DIR__ . '/repositories/CommentRepository.php',
        'RvRatingRepository' => __DIR__ . '/repositories/RatingRepository.php',
        'RvSubmissionRepository' => __DIR__ . '/repositories/SubmissionRepository.php',
        'RvReportRepository' => __DIR__ . '/repositories/ReportRepository.php',
        'RvDashboardRepository' => __DIR__ . '/repositories/DashboardRepository.php',
        'RvResearchService' => __DIR__ . '/services/ResearchService.php',
        'RvCommentService' => __DIR__ . '/services/CommentService.php',
        'RvRatingService' => __DIR__ . '/services/RatingService.php',
        'RvUploadService' => __DIR__ . '/services/UploadService.php',
        'RvSubmissionService' => __DIR__ . '/services/SubmissionService.php',
        'RvModerationService' => __DIR__ . '/services/ModerationService.php',
        'RvResearchController' => __DIR__ . '/controllers/ResearchController.php',
        'RvCommentController' => __DIR__ . '/controllers/CommentController.php',
        'RvRatingController' => __DIR__ . '/controllers/RatingController.php',
        'RvUploadController' => __DIR__ . '/controllers/UploadController.php',
        'RvSubmissionController' => __DIR__ . '/controllers/SubmissionController.php',
    ];
    if (isset($map[$class])) require_once $map[$class];
});
