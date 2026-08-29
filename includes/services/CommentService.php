<?php
class RvCommentService
{
    private RvCommentRepository $comments;
    private RvResearchRepository $researches;

    public function __construct(RvCommentRepository $comments, RvResearchRepository $researches)
    {
        $this->comments = $comments;
        $this->researches = $researches;
    }

    public function nestedForResearch(int $researchId, int $userId): array
    {
        $rows = $this->comments->activeForResearch($researchId);
        $counts = $this->comments->reactionCountsForResearch($researchId);
        $userReactions = $this->comments->userReactionsForResearch($userId, $researchId);
        $byId = [];
        $roots = [];

        foreach ($rows as $row) {
            $id = (int)$row['id'];
            $row['replies'] = [];
            $row['reaction_counts'] = $counts[$id] ?? ['likes' => 0, 'dislikes' => 0];
            $row['user_reaction'] = $userReactions[$id] ?? null;
            $byId[$id] = $row;
        }
        foreach (array_keys($byId) as $id) {
            $parentId = (int)($byId[$id]['parent_id'] ?? 0);
            if ($parentId > 0 && isset($byId[$parentId])) {
                $byId[$parentId]['replies'][] = &$byId[$id];
            } else {
                $roots[] = &$byId[$id];
            }
        }
        return $roots;
    }

    public function create(int $userId, int $researchId, string $text, int $parentId = 0): array
    {
        $text = trim($text);
        $length = function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : strlen($text);
        if (!$this->researches->exists($researchId)) return $this->failure('Research not found.', 404);
        if ($text === '' || $length > 2000) return $this->failure('Comment must be between 1 and 2,000 characters.', 422);
        if ($parentId > 0 && !$this->comments->activeParentExists($parentId, $researchId)) {
            return $this->failure('The comment you are replying to is no longer available.', 404);
        }
        try {
            $id = $this->comments->create($userId, $researchId, $text, $parentId);
            return $this->success($parentId > 0 ? 'Reply posted.' : 'Comment posted.', [
                'comment_id' => $id,
                'comment' => $this->comments->withUserById($id),
            ], 201);
        } catch (Throwable $e) {
            error_log('ResearchVault comment create failed: ' . $e->getMessage());
            return $this->failure('Could not post your comment.', 500);
        }
    }

    public function delete(int $commentId, int $userId, string $role): array
    {
        $comment = $this->comments->activeById($commentId);
        if (!$comment) return $this->failure('Comment not found.', 404);
        if ((int)$comment['user_id'] !== $userId && $role !== 'admin') {
            return $this->failure('You are not authorized to delete this comment.', 403);
        }
        return $this->comments->softDelete($commentId)
            ? $this->success('Comment deleted.')
            : $this->failure('Failed to delete comment.', 500);
    }

    public function toggleReaction(int $commentId, int $userId, string $reaction): array
    {
        if (!in_array($reaction, ['like', 'dislike'], true)) return $this->failure('Invalid reaction.', 422);
        if (!$this->comments->activeById($commentId)) return $this->failure('Comment not found.', 404);
        try {
            $action = $this->comments->toggleReaction($userId, $commentId, $reaction);
            return $this->success('Reaction updated.', [
                'action' => $action,
                'reactions' => $this->comments->reactionCounts($commentId),
                'user_reaction' => $this->comments->userReaction($userId, $commentId),
            ]);
        } catch (Throwable $e) {
            error_log('ResearchVault reaction update failed: ' . $e->getMessage());
            return $this->failure('Could not update reaction.', 500);
        }
    }

    public function reactionCounts(int $commentId): array { return $this->comments->reactionCounts($commentId); }
    public function userReaction(int $userId, int $commentId): ?string { return $this->comments->userReaction($userId, $commentId); }
    public function findActive(int $commentId): ?array { return $this->comments->activeById($commentId); }

    private function success(string $message, array $data = [], int $status = 200): array
    { return ['success' => true, 'message' => $message, 'data' => $data, 'status' => $status]; }
    private function failure(string $message, int $status): array
    { return ['success' => false, 'message' => $message, 'data' => [], 'status' => $status]; }
}
