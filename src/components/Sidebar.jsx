// Persistent sidebar: logo, role-conditional navigation, and the demo role
// switcher pills at the bottom (Prompts 1 & 2).

import { useApp } from '../context/AppContext.jsx';
import { ROLES } from '../constants/permissions.js';
import { ROLE_COLORS } from '../constants/colors.js';

export default function Sidebar() {
  const { state, perms, navigate, switchRole } = useApp();

  const navItems = [
    { id: 'dashboard', icon: 'grid-dots', label: 'Dashboard' },
    { id: 'feed', icon: 'layout-list', label: 'Notice feed' },
    ...(perms.create ? [{ id: 'create', icon: 'pencil-plus', label: 'Create notice' }] : []),
    ...(perms.approve
      ? [{ id: 'approvals', icon: 'checkbox', label: 'Approvals', badge: { text: '2', cls: 'red' } }]
      : []),
    { id: 'notifications', icon: 'bell', label: 'Notifications', badge: { text: '6', cls: 'gold' } },
    ...(perms.analytics ? [{ id: 'analytics', icon: 'chart-bar', label: 'Analytics' }] : []),
    ...(perms.admin ? [{ id: 'admin', icon: 'settings', label: 'Admin panel' }] : []),
    { id: 'profile', icon: 'user', label: 'Profile' },
  ];

  const isActive = (id) => state.screen === id || (state.screen === 'detail' && id === 'feed');

  return (
    <div className="sidebar">
      <div className="logo">
        <h1>Notice Board</h1>
        <span>Team bulletin system</span>
      </div>

      <div className="nav">
        {navItems.map((n) => (
          <div
            key={n.id}
            className={`nav-item${isActive(n.id) ? ' active' : ''}`}
            onClick={() => navigate(n.id)}
          >
            <i className={`ti ti-${n.icon}`} style={{ fontSize: 18 }} />
            <span>{n.label}</span>
            {n.badge && <span className={`badge ${n.badge.cls}`}>{n.badge.text}</span>}
          </div>
        ))}
      </div>

      <div className="role-switch">
        <label>Switch role</label>
        <div className="role-pills">
          {ROLES.map((r) => {
            const active = state.role === r;
            return (
              <span
                key={r}
                className={`role-pill${active ? ' active' : ''}`}
                style={{
                  color: ROLE_COLORS[r],
                  ...(active ? { background: ROLE_COLORS[r], borderColor: ROLE_COLORS[r] } : {}),
                }}
                onClick={() => switchRole(r)}
              >
                {r}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
