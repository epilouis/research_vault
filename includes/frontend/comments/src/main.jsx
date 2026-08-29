import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const rootNode = document.getElementById('research-comments-app');

function relativeTime(value) {
  if (!value) return '';
  const parsed = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) return value;
  const seconds = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 1000));
  if (seconds < 45) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return parsed.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: parsed.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined });
}

function countComments(items) {
  return items.reduce((total, item) => total + 1 + countComments(item.replies || []), 0);
}

function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`rv-react-toast ${toast.type || 'success'}`}>{toast.message}</div>;
}

function ReportDialog({ target, onClose, reportUrl, csrf, onToast }) {
  const [reason, setReason] = useState('spam');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  if (!target) return null;

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    try {
      const body = new FormData();
      body.set('csrf_token', csrf);
      body.set('comment_id', target.id);
      body.set('reason', reason);
      body.set('details', details);
      const response = await fetch(reportUrl, { method: 'POST', body, credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Could not send report.');
      onToast(data.message || 'Report sent.', 'success');
      onClose();
    } catch (error) {
      onToast(error.message || 'Could not send report.', 'error');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rv-report-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="rv-report-dialog" onSubmit={submit}>
        <div className="rv-report-head">
          <div><strong>Report comment</strong><span>by {target.commenter_name}</span></div>
          <button type="button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <label>Reason
          <select value={reason} onChange={(e) => setReason(e.target.value)}>
            <option value="spam">Spam</option>
            <option value="harassment">Harassment</option>
            <option value="inappropriate">Inappropriate content</option>
            <option value="misinformation">Misleading information</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>Details <span className="rv-muted">optional</span>
          <textarea maxLength="500" rows="4" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Tell the moderators what happened…" />
        </label>
        <div className="rv-report-actions">
          <button type="button" className="rv-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send report'}</button>
        </div>
      </form>
    </div>
  );
}

function CommentCard({ item, depth, onReply, onReact, onDelete, onReport, busyId }) {
  const [showReplies, setShowReplies] = useState(depth < 1 || (item.replies || []).length <= 2);
  const replies = item.replies || [];
  return (
    <article className="rv-comment-card" style={{ '--depth': Math.min(depth, 3) }}>
      <div className="rv-comment-main">
        <img className="rv-comment-avatar" src={item.profile_pic} alt="" loading="lazy" onError={(e) => { e.currentTarget.src = 'uploads/default.png'; }} />
        <div className="rv-comment-content">
          <div className="rv-comment-bubble">
            <div className="rv-comment-meta">
              <strong>{item.commenter_name}</strong>
              {item.is_uploader && <span className="rv-uploader-badge">Uploader</span>}
              <span>· {relativeTime(item.created_at)}</span>
            </div>
            <p>{item.comment}</p>
          </div>
          <div className="rv-comment-actions-row">
            <button className={item.user_reaction === 'like' ? 'active like' : ''} disabled={busyId === item.id} onClick={() => onReact(item.id, 'like')}>👍 <span>{item.reactions?.likes || 0}</span></button>
            <button className={item.user_reaction === 'dislike' ? 'active dislike' : ''} disabled={busyId === item.id} onClick={() => onReact(item.id, 'dislike')}>👎 <span>{item.reactions?.dislikes || 0}</span></button>
            <button onClick={() => onReply(item)}>Reply</button>
            {item.can_report && <button onClick={() => onReport(item)}>Report</button>}
            {item.can_delete && <button className="danger" onClick={() => onDelete(item)}>Delete</button>}
          </div>
        </div>
      </div>

      {replies.length > 0 && (
        <div className="rv-replies">
          {!showReplies && <button className="rv-show-replies" onClick={() => setShowReplies(true)}>View {replies.length} repl{replies.length === 1 ? 'y' : 'ies'}</button>}
          {showReplies && replies.map((reply) => (
            <CommentCard key={reply.id} item={reply} depth={depth + 1} onReply={onReply} onReact={onReact} onDelete={onDelete} onReport={onReport} busyId={busyId} />
          ))}
          {showReplies && replies.length > 2 && <button className="rv-show-replies" onClick={() => setShowReplies(false)}>Hide replies</button>}
        </div>
      )}
    </article>
  );
}

function CommentsApp() {
  const config = useMemo(() => ({
    researchId: Number(rootNode.dataset.researchId || 0),
    csrf: rootNode.dataset.csrf || '',
    apiUrl: rootNode.dataset.apiUrl || 'api/comments.php',
    reportUrl: rootNode.dataset.reportUrl || 'report_comment.php',
    currentUserName: rootNode.dataset.currentUserName || 'You',
    currentUserAvatar: rootNode.dataset.currentUserAvatar || 'uploads/default.png'
  }), []);

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [posting, setPosting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [reportTarget, setReportTarget] = useState(null);
  const [toast, setToast] = useState(null);

  function notify(message, type = 'success') {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2800);
  }

  async function loadComments({ quiet = false } = {}) {
    if (!quiet) setLoading(true);
    try {
      const response = await fetch(`${config.apiUrl}?research_id=${config.researchId}`, { credentials: 'same-origin', cache: 'no-store' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Could not load comments.');
      setComments(data.comments || []);
      setError('');
      return true;
    } catch (err) {
      setError(err.message || 'Could not load comments.');
      return false;
    } finally {
      if (!quiet) setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    const legacy = document.getElementById('legacy-comments-fallback');

    (async () => {
      const ok = await loadComments();
      if (cancelled) return;
      if (ok) {
        rootNode.dataset.reactMounted = '1';
        if (legacy) legacy.hidden = true;
        window.dispatchEvent(new CustomEvent('rv-react-comments-mounted'));
      } else {
        rootNode.dataset.reactMounted = '0';
        if (legacy) legacy.hidden = false;
      }
    })();

    const refresh = () => loadComments({ quiet: true });
    window.addEventListener('rv-comments-changed', refresh);

    return () => {
      cancelled = true;
      window.removeEventListener('rv-comments-changed', refresh);
      if (legacy) legacy.hidden = false;
      rootNode.dataset.reactMounted = '0';
    };
  }, []);

  async function postComment(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return notify('Write a comment first.', 'error');
    setPosting(true);
    try {
      const body = new FormData();
      body.set('action', 'create');
      body.set('csrf_token', config.csrf);
      body.set('research_id', String(config.researchId));
      body.set('comment', value);
      body.set('parent_id', replyTo ? String(replyTo.id) : '0');
      const response = await fetch(config.apiUrl, { method: 'POST', body, credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Could not post comment.');
      setText('');
      setReplyTo(null);
      await loadComments({ quiet: true });
      notify(data.message || 'Comment posted.');
    } catch (err) {
      notify(err.message || 'Could not post comment.', 'error');
    } finally {
      setPosting(false);
    }
  }

  async function react(commentId, reactionType) {
    setBusyId(commentId);
    try {
      const body = new FormData();
      body.set('action', 'react');
      body.set('csrf_token', config.csrf);
      body.set('comment_id', String(commentId));
      body.set('reaction_type', reactionType);
      const response = await fetch(config.apiUrl, { method: 'POST', body, credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Could not update reaction.');
      await loadComments({ quiet: true });
    } catch (err) {
      notify(err.message || 'Could not update reaction.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  async function remove(item) {
    if (!window.confirm('Delete this comment?')) return;
    setBusyId(item.id);
    try {
      const body = new FormData();
      body.set('action', 'delete');
      body.set('csrf_token', config.csrf);
      body.set('comment_id', String(item.id));
      const response = await fetch(config.apiUrl, { method: 'POST', body, credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'Could not delete comment.');
      await loadComments({ quiet: true });
      notify(data.message || 'Comment deleted.');
    } catch (err) {
      notify(err.message || 'Could not delete comment.', 'error');
    } finally {
      setBusyId(null);
    }
  }

  const total = countComments(comments);

  return (
    <section className="rv-comments-react">
      <Toast toast={toast} />
      <ReportDialog target={reportTarget} onClose={() => setReportTarget(null)} reportUrl={config.reportUrl} csrf={config.csrf} onToast={notify} />

      <div className="rv-comments-head">
        <div><h3>💬 Discussion</h3><p>Questions, reactions, and replies about this research.</p></div>
        <span>{total} comment{total === 1 ? '' : 's'}</span>
      </div>

      <form className="rv-comment-composer-react" onSubmit={postComment}>
        <img src={config.currentUserAvatar} alt="" onError={(e) => { e.currentTarget.src = 'uploads/default.png'; }} />
        <div className="rv-composer-body">
          {replyTo && <div className="rv-reply-chip">Replying to <strong>{replyTo.commenter_name}</strong><button type="button" onClick={() => setReplyTo(null)}>×</button></div>}
          <textarea value={text} maxLength="2000" onChange={(e) => setText(e.target.value)} placeholder={replyTo ? `Reply to ${replyTo.commenter_name}…` : `Comment as ${config.currentUserName}…`} />
          <div className="rv-composer-footer"><span>{text.length}/2000</span><button disabled={posting || !text.trim()}>{posting ? 'Posting…' : replyTo ? 'Reply' : 'Post comment'}</button></div>
        </div>
      </form>

      <div className="rv-comments-feed" aria-live="polite">
        {loading && <div className="rv-comments-state">Loading discussion…</div>}
        {!loading && error && <div className="rv-comments-state error">{error}<button onClick={() => loadComments()}>Retry</button></div>}
        {!loading && !error && comments.length === 0 && <div className="rv-comments-state"><div>💭</div><strong>No discussion yet</strong><span>Be the first to leave a thoughtful comment.</span></div>}
        {!loading && !error && comments.map((item) => (
          <CommentCard key={item.id} item={item} depth={0} onReply={(comment) => { setReplyTo(comment); rootNode.querySelector('textarea')?.focus(); }} onReact={react} onDelete={remove} onReport={setReportTarget} busyId={busyId} />
        ))}
      </div>
    </section>
  );
}

if (rootNode) {
  createRoot(rootNode).render(<CommentsApp />);
}
