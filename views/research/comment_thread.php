<?php
/** @var array $nested_comments */
/** @var int $user_id */
/** @var string $role */
/** @var string $csrfToken */

$renderCommentThread = static function (array $comments, int $depth = 0) use (&$renderCommentThread, $user_id, $role, $csrfToken): void {
    foreach ($comments as $comment):
        $commentId = (int)$comment['id'];
        $reactions = $comment['reaction_counts'] ?? ['likes' => 0, 'dislikes' => 0];
        $userReaction = $comment['user_reaction'] ?? null;
        $profile = !empty($comment['profile_pic']) && file_exists('uploads/' . $comment['profile_pic'])
            ? 'uploads/' . $comment['profile_pic']
            : 'uploads/default.png';
        ?>
        <div class="comment-item <?= $depth > 0 ? 'reply-indicator' : '' ?>"
             data-comment-id="<?= $commentId ?>"
             style="margin-left: <?= $depth * 2.5 ?>rem;">
            <div class="border-b pb-4" style="border-color: var(--border-color);">
                <div class="flex items-start gap-3 mb-2">
                    <div class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                        <img src="<?= htmlspecialchars($profile) ?>"
                             alt="<?= htmlspecialchars((string)$comment['commenter_name']) ?>"
                             class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1">
                        <div class="flex justify-between items-start">
                            <div>
                                <p class="font-semibold"><?= htmlspecialchars((string)$comment['commenter_name']) ?></p>
                                <p class="text-xs" style="color: var(--text-secondary);"><?= formatDate($comment['created_at']) ?></p>
                            </div>
                            <?php if ((int)$comment['commenter_id'] === $user_id || $role === 'admin'): ?>
                                <form method="POST" class="delete-form">
                                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                                    <input type="hidden" name="delete_comment" value="<?= $commentId ?>">
                                    <button type="submit" class="delete-comment-btn">🗑️ Delete</button>
                                </form>
                            <?php endif; ?>
                        </div>
                        <p class="mt-2 text-justify"><?= nl2br(htmlspecialchars((string)$comment['comment'])) ?></p>
                        <div class="comment-actions">
                            <button class="reaction-btn like-btn <?= $userReaction === 'like' ? 'liked' : '' ?>" data-comment-id="<?= $commentId ?>">
                                👍 <span class="like-count"><?= (int)($reactions['likes'] ?? 0) ?></span>
                            </button>
                            <button class="reaction-btn dislike-btn <?= $userReaction === 'dislike' ? 'disliked' : '' ?>" data-comment-id="<?= $commentId ?>">
                                👎 <span class="dislike-count"><?= (int)($reactions['dislikes'] ?? 0) ?></span>
                            </button>
                            <button type="button" class="reply-btn"
                                    data-comment-id="<?= $commentId ?>"
                                    data-commenter-name="<?= htmlspecialchars((string)$comment['commenter_name'], ENT_QUOTES, 'UTF-8') ?>">
                                💬 Reply
                            </button>
                        </div>
                    </div>
                </div>
                <?php if (!empty($comment['replies'])): ?>
                    <div class="replies-container mt-4">
                        <?php if (count($comment['replies']) > 2): ?>
                            <button type="button" class="show-replies-btn" data-comment-id="<?= $commentId ?>">
                                👁️ Show <?= count($comment['replies']) ?> replies
                            </button>
                            <div class="hidden-replies" id="replies-<?= $commentId ?>" style="display: none;">
                                <?php $renderCommentThread($comment['replies'], $depth + 1); ?>
                            </div>
                        <?php else: ?>
                            <?php $renderCommentThread($comment['replies'], $depth + 1); ?>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
            </div>
        </div>
        <?php
    endforeach;
};

if ($nested_comments) {
    $renderCommentThread($nested_comments);
} else {
    ?>
    <div class="text-center py-6" style="color: var(--text-secondary);">
        <div class="text-4xl mb-2">💭</div>
        <p>No comments yet. Be the first to comment!</p>
    </div>
    <?php
}
