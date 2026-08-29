(function () {
  'use strict';

  const root = document.getElementById('research-comments-app');
  const legacy = document.getElementById('legacy-comments-fallback');
  const form = document.getElementById('mainCommentForm');
  const container = document.getElementById('commentsContainer');

  if (!root || !legacy || !form || !container) return;

  const config = {
    researchId: Number(root.dataset.researchId || 0),
    apiUrl: root.dataset.apiUrl || 'api/comments.php',
    csrf: root.dataset.csrf || '',
    currentUserName: root.dataset.currentUserName || 'You',
    currentUserAvatar: root.dataset.currentUserAvatar || 'uploads/default.png'
  };

  const esc = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  function timeLabel(value) {
    if (!value) return 'Just now';
    const d = new Date(String(value).replace(' ', 'T'));
    if (Number.isNaN(d.getTime())) return esc(value);
    const sec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
    if (sec < 60) return 'Just now';
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    return d.toLocaleDateString();
  }

  function commentHtml(item, depth = 0) {
    const replies = Array.isArray(item.replies) ? item.replies : [];
    const deleteButton = item.can_delete
      ? `<button type="button" class="delete-comment-btn rv-bridge-delete" data-comment-id="${Number(item.id)}">🗑️ Delete</button>`
      : '';
    const reportButton = item.can_report
      ? `<button type="button" class="report-comment-btn" data-comment-id="${Number(item.id)}" data-commenter-name="${esc(item.commenter_name)}">🚩 Report</button>`
      : '';
    const uploader = item.is_uploader ? '<span class="badge badge-purple" style="margin-left:.35rem">Uploader</span>' : '';
    const nested = replies.length
      ? `<div class="replies-container mt-4">${replies.map(r => commentHtml(r, depth + 1)).join('')}</div>`
      : '';

    return `
      <div id="comment-${Number(item.id)}" class="comment-item ${depth > 0 ? 'reply-indicator' : ''}" data-comment-id="${Number(item.id)}" style="--comment-depth:${Math.min(3, depth)}">
        <div class="comment-body">
          <div class="flex items-start gap-3">
            <div class="comment-avatar"><img src="${esc(item.profile_pic || 'uploads/default.png')}" alt="" class="w-full h-full object-cover" onerror="this.src='uploads/default.png'"></div>
            <div class="flex-1 min-w-0">
              <div class="comment-author-row">
                <div><div class="comment-author">${esc(item.commenter_name)}${uploader}</div><div class="comment-time">${timeLabel(item.created_at)}</div></div>
                ${deleteButton}
              </div>
              <p class="comment-text">${esc(item.comment).replaceAll('\n', '<br>')}</p>
              <div class="comment-actions">
                <button type="button" class="reaction-btn like-btn ${item.user_reaction === 'like' ? 'liked' : ''}" data-comment-id="${Number(item.id)}">👍 <span class="like-count">${Number(item.reactions?.likes || 0)}</span></button>
                <button type="button" class="reaction-btn dislike-btn ${item.user_reaction === 'dislike' ? 'disliked' : ''}" data-comment-id="${Number(item.id)}">👎 <span class="dislike-count">${Number(item.reactions?.dislikes || 0)}</span></button>
                <button type="button" class="reply-btn" data-comment-id="${Number(item.id)}" data-commenter-name="${esc(item.commenter_name)}">💬 Reply</button>
                ${reportButton}
              </div>
            </div>
          </div>
          ${nested}
        </div>
      </div>`;
  }

  function updateCount(items) {
    const countAll = (list) => list.reduce((n, x) => n + 1 + countAll(x.replies || []), 0);
    const total = countAll(items || []);
    const pill = legacy.querySelector('.comment-count-pill');
    if (pill) pill.textContent = `${total} comment${total === 1 ? '' : 's'}`;
  }

  async function loadLegacyComments() {
    const response = await fetch(`${config.apiUrl}?research_id=${encodeURIComponent(config.researchId)}`, {
      credentials: 'same-origin',
      cache: 'no-store'
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.message || 'Could not refresh comments.');
    const items = data.comments || [];
    container.innerHTML = items.length
      ? items.map(item => commentHtml(item)).join('')
      : '<div class="empty-comments"><div class="text-4xl mb-2">💭</div><p class="font-semibold">No discussion yet</p><p class="text-sm mt-1">Be the first to leave a thoughtful comment about this research.</p></div>';
    updateCount(items);
  }

  async function apiPost(fields) {
    const body = new FormData();
    Object.entries(fields).forEach(([key, value]) => body.set(key, String(value ?? '')));
    window.RVUX?.progress(true);
    try {
      const response = await fetch(config.apiUrl, {
        method: 'POST',
        body,
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'X-ResearchVault-Ajax': '1' }
      });
      let data;
      try { data = await response.json(); }
      catch (_) { throw new Error('The comment API returned an invalid response.'); }
      if (!response.ok || !data.success) throw new Error(data.message || 'Comment action failed.');
      return data;
    } finally {
      window.RVUX?.progress(false);
    }
  }

  // Guarantee no full-page submit when the React island is unavailable.
  form.addEventListener('submit', async function (event) {
    if (root.dataset.reactMounted === '1') return;
    event.preventDefault();

    const text = document.getElementById('commentText');
    const parent = document.getElementById('parentId');
    const value = (text?.value || '').trim();
    if (!value) {
      window.showToast?.('Please enter a comment', 'error');
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    const original = button?.textContent || 'Post Comment';
    if (button) { button.disabled = true; button.textContent = 'Posting…'; }

    try {
      const result = await apiPost({
        action: 'create',
        csrf_token: config.csrf,
        research_id: config.researchId,
        comment: value,
        parent_id: parent?.value || 0
      });
      if (text) text.value = '';
      if (parent) parent.value = '';
      if (typeof window.cancelReply === 'function') window.cancelReply();
      await loadLegacyComments();
      window.showToast?.(result.message || 'Comment posted.', 'success');
      window.dispatchEvent(new CustomEvent('rv-comments-changed'));
    } catch (error) {
      window.showToast?.(error.message || 'Could not post comment.', 'error');
    } finally {
      if (button) { button.disabled = false; button.textContent = original; }
    }
  });

  // Dynamic reaction handling for fallback comments.
  legacy.addEventListener('click', async function (event) {
    if (root.dataset.reactMounted === '1') return;

    const reactionButton = event.target.closest('.like-btn, .dislike-btn');
    if (reactionButton) {
      event.preventDefault();
      const item = reactionButton.closest('.comment-item');
      const id = Number(reactionButton.dataset.commentId || 0);
      if (!id) return;
      reactionButton.disabled = true;
      try {
        const data = await apiPost({
          action: 'react',
          csrf_token: config.csrf,
          comment_id: id,
          reaction_type: reactionButton.classList.contains('like-btn') ? 'like' : 'dislike'
        });
        const like = item?.querySelector('.like-btn');
        const dislike = item?.querySelector('.dislike-btn');
        if (like) {
          like.querySelector('.like-count').textContent = Number(data.reactions?.likes || 0);
          like.classList.toggle('liked', data.user_reaction === 'like');
        }
        if (dislike) {
          dislike.querySelector('.dislike-count').textContent = Number(data.reactions?.dislikes || 0);
          dislike.classList.toggle('disliked', data.user_reaction === 'dislike');
        }
      } catch (error) {
        window.showToast?.(error.message || 'Could not update reaction.', 'error');
      } finally {
        reactionButton.disabled = false;
      }
      return;
    }

    const deleteButton = event.target.closest('.rv-bridge-delete');
    if (deleteButton) {
      event.preventDefault();
      if (!(await window.RVUX.confirm({title:'Delete comment?',message:'This comment will be removed from the discussion.',confirmText:'Delete comment',tone:'danger'}))) return;
      const id = Number(deleteButton.dataset.commentId || 0);
      try {
        const data = await apiPost({ action: 'delete', csrf_token: config.csrf, comment_id: id });
        await loadLegacyComments();
        window.showToast?.(data.message || 'Comment deleted.', 'success');
      } catch (error) {
        window.showToast?.(error.message || 'Could not delete comment.', 'error');
      }
    }
  }, true);

  // If React loads successfully later, it will hide this fallback automatically.
  window.addEventListener('rv-react-comments-mounted', function () {
    legacy.hidden = true;
  });

  // Visible diagnostic in the console; useful while testing locally.
  window.setTimeout(function () {
    if (root.dataset.reactMounted === '1') {
      console.info('[Research Vault] React comments mounted.');
    } else {
      console.warn('[Research Vault] React comments did not mount; AJAX fallback is active. Posting will still NOT reload the page.');
      legacy.hidden = false;
    }
  }, 1500);
})();
