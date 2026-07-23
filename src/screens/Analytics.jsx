// Analytics (Prompt 10): engagement stat cards, a category bar chart, and a
// per-member engagement table with colour-coded rates.

import { ROLE_COLORS } from '../constants/colors.js';
import Avatar from '../components/Avatar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { TEAM, ENGAGEMENT_RATES } from '../api/data/team.js';

const CATS = [
  { name: 'HR', count: 3, color: '#4ECDC4' },
  { name: 'General', count: 2, color: '#C9A96E' },
  { name: 'Event', count: 2, color: '#7B68EE' },
  { name: 'IT', count: 2, color: '#FF6B6B' },
  { name: 'Policy', count: 1, color: '#FFA502' },
];

function rateColor(r) {
  if (r > 70) return 'var(--teal)';
  if (r > 50) return 'var(--amber)';
  return 'var(--red)';
}

export default function Analytics() {
  const maxC = Math.max(...CATS.map((c) => c.count));

  return (
    <div className="fade-in">
      <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="stat-card">
          <div className="stat-num">78%</div>
          <div className="stat-label">Avg read rate</div>
        </div>
        <div className="stat-card">
          <div className="stat-num" style={{ color: 'var(--teal)' }}>2.4h</div>
          <div className="stat-label">Avg response time</div>
        </div>
        <div className="stat-card">
          <div className="stat-num" style={{ color: 'var(--purple)' }}>12</div>
          <div className="stat-label">Comments this week</div>
        </div>
      </div>

      <div className="card" style={{ cursor: 'default' }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Notices by category</div>
        {CATS.map((c) => (
          <div className="bar-chart-row" key={c.name}>
            <span className="bar-label">{c.name}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(c.count / maxC) * 100}%`, background: `${c.color}40` }}>
                <span style={{ color: c.color }}>{c.count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ cursor: 'default', marginTop: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Team engagement</div>
        {TEAM.map((m, i) => {
          const r = ENGAGEMENT_RATES[i];
          const c = rateColor(r);
          return (
            <div className="engagement-row" key={m.name}>
              <Avatar initial={m.name[0]} color={ROLE_COLORS[m.role]} size={28} />
              <span className="eng-name">{m.name}</span>
              <div style={{ flex: 1 }}>
                <ProgressBar pct={r} color={c} />
              </div>
              <span className="eng-pct" style={{ color: c }}>{r}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
