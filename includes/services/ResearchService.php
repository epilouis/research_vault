<?php
class RvResearchService
{
    private RvResearchRepository $researches;
    private RvUserRepository $users;
    private RvRatingService $ratings;
    private RvCommentService $comments;

    public function __construct(
        RvResearchRepository $researches,
        RvUserRepository $users,
        RvRatingService $ratings,
        RvCommentService $comments
    ) {
        $this->researches = $researches;
        $this->users = $users;
        $this->ratings = $ratings;
        $this->comments = $comments;
    }

    public function page(string $doi, int $userId): ?array
    {
        $research = $this->researches->findByDoiWithUploader($doi);
        $user = $this->users->findById($userId);
        if (!$research || !$user) return null;
        $researchId = (int)$research['id'];
        return [
            'research' => $research,
            'user' => $user,
            'rating' => $this->ratings->summary($researchId),
            'user_rating' => $this->ratings->userRating($userId, $researchId),
            'comments' => $this->comments->nestedForResearch($researchId, $userId),
        ];
    }

    public function generateDoi(): string
    {
        for ($i = 0; $i < 20; $i++) {
            $doi = '10.7777/RV.' . date('Y') . '.' . strtoupper(bin2hex(random_bytes(4)));
            if (!$this->researches->doiExists($doi)) return $doi;
        }
        throw new RuntimeException('Could not generate a unique DOI.');
    }
}
