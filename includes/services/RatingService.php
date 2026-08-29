<?php
class RvRatingService
{
    private RvRatingRepository $ratings;
    private RvResearchRepository $researches;

    public function __construct(RvRatingRepository $ratings, RvResearchRepository $researches)
    { $this->ratings = $ratings; $this->researches = $researches; }

    public function summary(int $researchId): array { return $this->ratings->summary($researchId); }
    public function userRating(int $userId, int $researchId): ?int { return $this->ratings->userRating($userId, $researchId); }

    public function rate(int $userId, int $researchId, int $rating): array
    {
        if ($rating < 1 || $rating > 5) return $this->failure('Choose a rating from 1 to 5 stars.', 422);
        if (!$this->researches->exists($researchId)) return $this->failure('Research not found.', 404);
        try {
            $action = $this->ratings->upsert($userId, $researchId, $rating);
            return [
                'success' => true,
                'message' => $action === 'updated' ? 'Rating updated.' : 'Rating submitted.',
                'data' => ['rating' => $rating] + $this->ratings->summary($researchId),
                'status' => 200,
            ];
        } catch (Throwable $e) {
            error_log('ResearchVault rating save failed: ' . $e->getMessage());
            return $this->failure('Could not save your rating.', 500);
        }
    }

    private function failure(string $message, int $status): array
    { return ['success' => false, 'message' => $message, 'data' => [], 'status' => $status]; }
}
