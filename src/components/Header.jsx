// Top header bar: page title, "logged in as" role indicator, logout, and the
// role-coloured user avatar.

import { useApp } from '../context/AppContext.jsx';
import { ROLE_COLORS } from '../constants/colors.js';
import Avatar from './Avatar.jsx';

const TITLES = {
  dashboard: 'Dashboard',
  feed: 'Notice feed',
  detail: 'Notice detail',
  create: 'Create notice',
  approvals: 'Approval queue',
  notifications: 'Notifications',
  analytics: 'Analytics',
  admin: 'Admin panel',
  profile: 'Profile',
};

export default function Header() {
  const { state, logout } = useApp();
  const rc = ROLE_COLORS[state.role];

  return (
    <div className="header">
      <div>
        <h2>{TITLES[state.screen] || 'Dashboard'}</h2>
        <div className="sub">
          Logged in as <b style={{ color: rc }}>{state.role}</b>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button className="btn btn-ghost" style={{ padding: '8px 16px' }} onClick={logout}>
          <i className="ti ti-logout" style={{ fontSize: 14 }} /> Logout
        </button>
        <Avatar initial={state.userName[0]} color={rc} />
      </div>
    </div>
  );
}
