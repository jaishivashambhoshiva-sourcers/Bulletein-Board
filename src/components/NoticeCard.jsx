// A single notice card as shown in the feed, dashboard and pinned lists.
// Clicking it opens the notice detail.

import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';
import { priorityColor } from '../helpers/notice.js';
import { fmtDate } from '../helpers/date.js';
import Avatar from './Avatar.jsx';
import ProgressBar from './ProgressBar.jsx';
import { BadgePill, Tag, PinnedMark } from './Badge.jsx';

export default function NoticeCard({ notice }) {
  const { openNotice } = useApp();
  const pct = Math.round((notice.acked / notice.total) * 100);
  const pc = priorityColor(notice.priority);

  return (
    <div className="card fade-in" onClick={() => openNotice(notice.id)}>
      <div className="card-row">
        <Avatar initial={notice.author[0]} color={ROLE_COLORS[notice.role]} />
        <div className="card-body">
          <div className="card-meta">
            {notice.pinned && <PinnedMark />}
            <BadgePill label={notice.priority} color={pc} />
            <Tag label={notice.category} />
          </div>
          <div className="card-title">{notice.title}</div>
          <div className="card-sub">
            {notice.author} · {notice.role} · {fmtDate(notice.date)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 10 }}>
            <div style={{ flex: 1, maxWidth: 140 }}>
              <ProgressBar pct={pct} />
            </div>
            <span style={{ fontSize: 11, color: 'var(--text3)' }}>
              {notice.acked}/{notice.total} acknowledged
            </span>
            {notice.comments.length > 0 && (
              <span style={{ fontSize: 11, color: 'var(--text3)' }}>
                <i className="ti ti-message" style={{ fontSize: 13 }} /> {notice.comments.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
