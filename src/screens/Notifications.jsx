// Notifications (Prompt 9): type-coded, clickable cards that navigate to the
// related notice detail.

import { useApp } from '../context/AppContext.jsx';
import { NOTIFICATIONS } from '../api/data/notifications.js';

export default function Notifications() {
  const { openNotice } = useApp();

  return (
    <div>
      {NOTIFICATIONS.map((n, i) => (
        <div className="card notif-item fade-in" key={i} onClick={() => openNotice(n.nid)}>
          <div
            className="avatar"
            style={{ width: 38, height: 38, background: `${n.color}15`, border: `1px solid ${n.color}30`, color: n.color }}
          >
            <i className={`ti ti-${n.icon}`} style={{ fontSize: 17 }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{n.text}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{n.time}</div>
          </div>
          <i className="ti ti-chevron-right" style={{ fontSize: 16, color: 'var(--text3)' }} />
        </div>
      ))}
    </div>
  );
}
