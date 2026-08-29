<?php
class RvModerationService
{
    private RvReportRepository $reports;
    private RvCommentService $comments;
    public function __construct(RvReportRepository $reports, RvCommentService $comments)
    { $this->reports = $reports; $this->comments = $comments; }
    public function pendingCount(): int { return $this->reports->pendingCount(); }
    public function reports(string $status): array { return $this->reports->listByStatus($status); }
    public function replyPreview(int $commentId): array { return $this->reports->replyPreview($commentId); }
    public function counts(): array { return $this->reports->statusCounts(); }

    public function submitReport(int $commentId, int $reporterId, string $reason, string $details): array
    {
        $allowed = ['spam', 'harassment', 'inappropriate', 'misinformation', 'other'];
        if ($commentId < 1 || !in_array($reason, $allowed, true)) return $this->failure('Please choose a valid report reason.', 422);
        $length = function_exists('mb_strlen') ? mb_strlen($details, 'UTF-8') : strlen($details);
        if ($length > 500) return $this->failure('Report details must be 500 characters or fewer.', 422);
        $comment = $this->comments->findActive($commentId);
        if (!$comment) return $this->failure('Comment not found.', 404);
        if ((int)$comment['user_id'] === $reporterId) return $this->failure('You cannot report your own comment.', 422);
        try {
            $this->reports->create($commentId, $reporterId, $reason, trim($details));
            return $this->success('Report sent to the administrators for review.', [], 201);
        } catch (mysqli_sql_exception $e) {
            if ((int)$e->getCode() === 1062) return $this->failure('You already reported this comment.', 409);
            error_log('Comment report error: ' . $e->getMessage());
            return $this->failure('Could not submit the report. Please try again.', 500);
        }
    }

    public function deleteReportedComment(int $commentId, int $adminId): array
    {
        try {
            return $this->reports->deleteCommentAndResolve($commentId, $adminId)
                ? $this->success('Comment removed and related reports resolved.')
                : $this->failure('Could not remove the comment.', 500);
        } catch (Throwable $e) {
            error_log('Admin comment moderation error: ' . $e->getMessage());
            return $this->failure('Could not remove the comment.', 500);
        }
    }
    public function closeReport(int $reportId, int $adminId, string $status): bool
    {
        if (!in_array($status, ['resolved', 'dismissed'], true)) return false;
        return $this->reports->resolve($reportId, $adminId, $status);
    }
    public function report(int $id): ?array { return $this->reports->findById($id); }

    private function success(string $message, array $data = [], int $status = 200): array
    { return ['success' => true, 'message' => $message, 'data' => $data, 'status' => $status]; }
    private function failure(string $message, int $status): array
    { return ['success' => false, 'message' => $message, 'data' => [], 'status' => $status]; }
}
