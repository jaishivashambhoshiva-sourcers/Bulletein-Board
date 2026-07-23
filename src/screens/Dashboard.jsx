// Dashboard (Prompt 3): stats bar, pinned notices, team roster, mini calendar
// and a permission-gated "New notice" button.

import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';
import { statusColor } from '../helpers/notice.js';
import Avatar from '../components/Avatar.jsx';
import Calendar from '../components/Calendar.jsx';
import NoticeCard from '../components/NoticeCard.jsx';
import { TEAM } from '../api/data/team.js';

function StatCard({ num, label, color }) {
  return (
    <div className="stat-card">
      <div className="stat-num" style={{ color }}>{num}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const { state, perms, navigate } = useApp();
  const notices = state.notices;
  const pinned = notices.filter((n) => n.pinned);
  const unacked = notices.filter((n) => n.acked < n.total).length;
  const online = TEAM.filter((t) => t.status === 'online').length;

  return (
    <div className="fade-in">
      <div className="stats">
        <StatCard num={notices.length} label="Total notices" color="var(--gold)" />
        <StatCard num={unacked} label="Pending ack" color="var(--red)" />
        <StatCard num={online} label="Team online" color="var(--teal)" />
        <StatCard num={pinned.length} label="Pinned" color="var(--purple)" />
      </div>

      <div className="grid-main">
        <div>
          <div className="section-title">
            <i className="ti ti-pin" style={{ fontSize: 16, color: 'var(--gold)' }} /> Pinned notices
          </div>
          {pinned.map((n) => (
            <NoticeCard key={n.id} notice={n} />
          ))}
          <div style={{ marginTop: 8 }}>
            <span
              style={{ fontSize: 12, color: 'var(--gold)', cursor: 'pointer' }}
              onClick={() => navigate('feed')}
            >
              View all notices →
            </span>
          </div>
        </div>

        <div>
          <div className="section-title">
            <i className="ti ti-users" style={{ fontSize: 16, color: 'var(--teal)' }} /> Team
          </div>
          <div className="team-list">
            {TEAM.slice(0, 6).map((m) => (
              <div className="team-row" key={m.name}>
                <div style={{ position: 'relative' }}>
                  <Avatar initial={m.name[0]} color={ROLE_COLORS[m.role]} size={32} />
                  <div className="status-dot" style={{ background: statusColor(m.status) }} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>{m.role}</div>
                </div>
              </div>
            ))}
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 8, textAlign: 'center' }}>
              +{TEAM.length - 6} more
            </div>
          </div>

          {perms.create && (
            <button
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 14, padding: '12px 20px' }}
              onClick={() => navigate('create')}
            >
              <i className="ti ti-plus" style={{ fontSize: 15 }} /> New notice
            </button>
          )}

          <div style={{ marginTop: 16 }}>
            <Calendar />
          </div>
        </div>
      </div>
    </div>
  );
}
