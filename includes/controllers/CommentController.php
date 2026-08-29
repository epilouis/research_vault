<?php
class RvCommentController
{
    private RvCommentService $comments;
    private RvResearchRepository $researches;
    private RvUserRepository $users;

    public function __construct(RvCommentService $comments, RvResearchRepository $researches, RvUserRepository $users)
    { $this->comments = $comments; $this->researches = $researches; $this->users = $users; }

    public function list(int $researchId, int $userId): array
    {
        $ownerId = $this->researches->ownerId($researchId);
        if ($ownerId === null) return $this->failure('Research not found.', 404);
        $role = $this->users->roleById($userId) ?? 'student';
        $items = [];
        foreach ($this->comments->nestedForResearch($researchId, $userId) as $comment) {
            $items[] = $this->payload($comment, $userId, $role, $ownerId);
        }
        return ['success' => true, 'message' => 'Comments loaded.', 'data' => ['comments' => $items, 'current_user' => ['id' => $userId, 'role' => $role]], 'status' => 200];
    }

    public function act(string $action, array $input, int $userId): array
    {
        $role = $this->users->roleById($userId) ?? 'student';
        if ($action === 'create') return $this->comments->create($userId, (int)($input['research_id'] ?? 0), (string)($input['comment'] ?? ''), (int)($input['parent_id'] ?? 0));
        if ($action === 'react') return $this->comments->toggleReaction((int)($input['comment_id'] ?? 0), $userId, strtolower(trim((string)($input['reaction_type'] ?? ''))));
        if ($action === 'delete') return $this->comments->delete((int)($input['comment_id'] ?? 0), $userId, $role);
        return $this->failure('Unknown comment action.', 422);
    }

    private function payload(array $comment, int $userId, string $role, int $ownerId): array
    {
        $commenterId = (int)($comment['commenter_id'] ?? $comment['user_id'] ?? 0);
        $replies = [];
        foreach (($comment['replies'] ?? []) as $reply) $replies[] = $this->payload($reply, $userId, $role, $ownerId);
        $profile = trim((string)($comment['profile_pic'] ?? ''));
        return [
            'id' => (int)$comment['id'],
            'parent_id' => !empty($comment['parent_id']) ? (int)$comment['parent_id'] : null,
            'comment' => (string)$comment['comment'],
            'created_at' => (string)$comment['created_at'],
            'commenter_id' => $commenterId,
            'commenter_name' => trim((string)($comment['commenter_name'] ?? 'Research Vault user')),
            'profile_pic' => $profile !== '' ? 'uploads/' . rawurlencode($profile) : 'uploads/default.png',
            'is_uploader' => $commenterId === $ownerId,
            'can_delete' => $commenterId === $userId || $role === 'admin',
            'can_report' => $commenterId !== $userId,
            'reactions' => $comment['reaction_counts'] ?? ['likes' => 0, 'dislikes' => 0],
            'user_reaction' => $comment['user_reaction'] ?? null,
            'replies' => $replies,
        ];
    }

    private function failure(string $message, int $status): array
    { return ['success' => false, 'message' => $message, 'data' => [], 'status' => $status]; }
}
