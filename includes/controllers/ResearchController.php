<?php
class RvResearchController
{
    private RvResearchService $researches;
    private RvRatingService $ratings;
    private RvCommentService $comments;

    public function __construct(RvResearchService $researches, RvRatingService $ratings, RvCommentService $comments)
    { $this->researches = $researches; $this->ratings = $ratings; $this->comments = $comments; }

    public function show(string $doi, int $userId): ?array { return $this->researches->page($doi, $userId); }

    public function handlePost(int $researchId, int $userId, string $role, array $post): array
    {
        if (isset($post['rating'])) return $this->ratings->rate($userId, $researchId, (int)$post['rating']);
        if (isset($post['delete_comment'])) return $this->comments->delete((int)$post['delete_comment'], $userId, $role);
        if (array_key_exists('comment', $post)) {
            return $this->comments->create(
                $userId,
                $researchId,
                (string)$post['comment'],
                (int)($post['parent_id'] ?? 0)
            );
        }
        return ['success' => false, 'message' => 'Unknown action.', 'data' => [], 'status' => 422];
    }
}
