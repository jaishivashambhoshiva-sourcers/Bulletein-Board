// Approval queue (Prompt 8): pending counter plus approve/reject cards with
// immediate, irreversible visual feedback.

import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';
import { fmtDate } from '../helpers/date.js';
import Avatar from '../components/Avatar.jsx';

export default function Approvals() {
  const { state, approveNotice } = useApp();

  // The two lower-authority notices stand in as the pending-approval queue.
  const pending = state.notices.filter((n) => n.id === 3 || n.id === 4);
  const decided = Object.keys(state.approvalDecisions).length;
  const pendingCount = pending.length - decided;

  return (
    <div className="fade-in">
      <div
        className="stat-card"
        style={{ marginBottom: 20, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 16 }}
      >
        <div className="stat-num" style={{ fontSize: 28 }}>{pendingCount}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Pending approvals</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>Notices awaiting your review</div>
        </div>
      </div>

      {pending.map((n) => {
        const dec = state.approvalDecisions[n.id];
        const approved = dec === 'approved';
        return (
          <div className="card" style={dec ? { opacity: 0.4 } : undefined} key={n.id}>
            <div className="card-row">
              <Avatar initial={n.author[0]} color={ROLE_COLORS[n.role]} />
              <div className="card-body">
                <div className="card-title">{n.title}</div>
                <div className="card-sub" style={{ marginBottom: 8 }}>
                  {n.author} · {n.role} · {fmtDate(n.date)}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>
                  {n.body.substring(0, 120)}...
                </div>
                {dec ? (
                  <span
                    className="badge-pill"
                    style={{
                      color: approved ? 'var(--teal)' : 'var(--red)',
                      background: approved ? 'rgba(78,205,196,0.12)' : 'rgba(255,71,87,0.12)',
                      border: `1px solid ${approved ? 'rgba(78,205,196,0.3)' : 'rgba(255,71,87,0.3)'}`,
                    }}
                  >
                    {dec}
                  </span>
                ) : (
                  <div className="approval-actions">
                    <button
                      className="btn btn-primary"
                      style={{ padding: '8px 20px' }}
                      onClick={() => approveNotice(n.id, 'approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '8px 20px' }}
                      onClick={() => approveNotice(n.id, 'rejected')}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
