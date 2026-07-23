// Profile & settings (Prompt 12): identity header plus notification and display
// preference toggles.

import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';

const NOTIF_PREFS = [
  'Push notifications for new notices',
  'Email digest (daily summary)',
  'Comment reply alerts',
  'Approval request alerts',
];

const DISPLAY_PREFS = ['Compact notice cards', 'Show read receipts', 'Show comment previews'];

export default function Profile() {
  const { state } = useApp();
  const rc = ROLE_COLORS[state.role];

  return (
    <div style={{ maxWidth: 480 }} className="fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
        <div
          className="avatar"
          style={{ width: 72, height: 72, fontSize: 26, fontWeight: 700, background: `${rc}20`, border: `2px solid ${rc}50`, color: rc }}
        >
          {state.userName[0]}
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{state.userName}</div>
          <div style={{ fontSize: 13, color: 'var(--text3)' }}>{state.role} · Avadeti Media</div>
          <div style={{ fontSize: 12, color: 'var(--teal)', marginTop: 2 }}>Online</div>
        </div>
      </div>

      <div className="section-title">Notification preferences</div>
      <div className="prefs-box" style={{ marginBottom: 24 }}>
        {NOTIF_PREFS.map((p, i) => (
          <label className="check-row" key={p}>
            <span>{p}</span>
            <input type="checkbox" defaultChecked={i < 3} />
          </label>
        ))}
      </div>

      <div className="section-title">Display</div>
      <div className="prefs-box">
        {DISPLAY_PREFS.map((p) => (
          <label className="check-row" key={p}>
            <span>{p}</span>
            <input type="checkbox" defaultChecked />
          </label>
        ))}
      </div>
    </div>
  );
}
