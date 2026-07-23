// Notice detail (Prompt 6): full content, acknowledge toggle with live progress,
// and a working comment thread.

import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';
import { priorityColor } from '../helpers/notice.js';
import { fmtDate } from '../helpers/date.js';
import Avatar from '../components/Avatar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { BadgePill, Tag, PinnedMark } from '../components/Badge.jsx';

export default function NoticeDetail() {
  const { selectedNotice: n, state, navigate, toggleAck, addComment } = useApp();
  const [draft, setDraft] = useState('');

  if (!n) return null;

  const pct = Math.round((n.acked / n.total) * 100);
  const pc = priorityColor(n.priority);
  const isAcked = !!state.acked[n.id];

  const post = () => {
    if (!draft.trim()) return;
    addComment(n.id, draft);
    setDraft('');
  };

  return (
    <div>
      <div
        style={{ marginBottom: 20, cursor: 'pointer', color: 'var(--text3)', fontSize: 13 }}
        onClick={() => navigate('feed')}
      >
        ← Back to feed
      </div>

      <div className="detail-panel fade-in">
        <div className="card-meta" style={{ marginBottom: 16 }}>
          <BadgePill label={n.priority} color={pc} />
          <Tag label={n.category} />
          {n.pinned && <PinnedMark />}
        </div>

        <div className="detail-title">{n.title}</div>

        <div
          style={{
            fontSize: 13,
            color: 'var(--text3)',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <Avatar initial={n.author[0]} color={ROLE_COLORS[n.role]} size={32} />
          <span>
            {n.author} · {n.role} · {fmtDate(n.date)}
          </span>
        </div>

        <div className="detail-body">{n.body}</div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            paddingTop: 16,
            borderTop: '1px solid var(--gold-glow)',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 6 }}>
              {n.acked}/{n.total} acknowledged
            </div>
            <ProgressBar pct={pct} />
          </div>
          <button className={`btn ${isAcked ? 'btn-ghost' : 'btn-primary'}`} onClick={() => toggleAck(n.id)}>
            {isAcked ? (
              <>
                <i className="ti ti-check" style={{ fontSize: 14 }} /> Acknowledged
              </>
            ) : (
              'Acknowledge'
            )}
          </button>
        </div>
      </div>

      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>
        Comments ({n.comments.length})
      </div>

      {n.comments.map((c, i) => (
        <div className="comment" key={i}>
          <Avatar initial={c.user[0]} color="#7B68EE" size={32} />
          <div>
            <div className="comment-user">
              {c.user}
              <span className="comment-time">{c.time}</span>
            </div>
            <div className="comment-text">{c.text}</div>
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <input
          className="input"
          style={{ flex: 1 }}
          placeholder="Write a comment..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && post()}
        />
        <button className="btn btn-primary" onClick={post}>
          Post
        </button>
      </div>
    </div>
  );
}
