// Login screen (Prompt 1). Luxury dark aesthetic with email/password fields, a
// role picker used for role detection, and an SSO placeholder. Any credentials
// are accepted in this demo build — the selected role drives the whole app.

import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { ROLES } from '../constants/permissions.js';
import { ROLE_COLORS } from '../constants/colors.js';

export default function Login() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Director');

  const submit = (e) => {
    e.preventDefault();
    login(role);
  };

  return (
    <div className="login-wrap">
      <form className="login-card fade-in" onSubmit={submit}>
        <div className="login-brand">
          <h1>Notice Board</h1>
          <span>Team bulletin system · Avadeti Media</span>
        </div>

        <label className="field-label">Email</label>
        <input
          className="input"
          type="email"
          placeholder="you@avadeti.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: 16 }}
        />

        <label className="field-label">Password</label>
        <input
          className="input"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: 20 }}
        />

        <label className="field-label">Sign in as</label>
        <div className="role-pills" style={{ marginBottom: 22 }}>
          {ROLES.map((r) => {
            const active = role === r;
            return (
              <span
                key={r}
                className={`role-pill${active ? ' active' : ''}`}
                style={{
                  color: ROLE_COLORS[r],
                  ...(active ? { background: ROLE_COLORS[r], borderColor: ROLE_COLORS[r] } : {}),
                }}
                onClick={() => setRole(r)}
              >
                {r}
              </span>
            );
          })}
        </div>

        <button className="btn btn-primary" type="submit" style={{ width: '100%', padding: '12px 20px' }}>
          Sign in
        </button>

        <div className="login-divider"><span>or</span></div>

        <button
          type="button"
          className="btn btn-ghost"
          style={{ width: '100%', padding: '12px 20px' }}
          onClick={() => login(role)}
        >
          <i className="ti ti-building-bank" style={{ fontSize: 15 }} /> Continue with Corporate SSO
        </button>
      </form>
    </div>
  );
}
