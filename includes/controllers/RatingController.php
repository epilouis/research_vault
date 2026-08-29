<?php
class RvRatingController
{
    private RvRatingService $ratings;
    public function __construct(RvRatingService $ratings) { $this->ratings = $ratings; }
    public function store(array $input, int $userId): array
    { return $this->ratings->rate($userId, (int)($input['research_id'] ?? 0), (int)($input['rating'] ?? 0)); }
}
