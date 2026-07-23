// Admin panel (Prompt 11): user management with an inline role-change dropdown,
// category CRUD affordances, and a moderation queue empty state.

import { useState } from 'react';
import { ROLE_COLORS } from '../constants/colors.js';
import { ROLES } from '../constants/permissions.js';
import { statusColor } from '../helpers/notice.js';
import { TEAM } from '../api/data/team.js';
import Avatar from '../components/Avatar.jsx';

const CATEGORY_NAMES = ['HR', 'Policy', 'General', 'Event', 'IT', 'Urgent'];

export default function Admin() {
  // Local, in-memory roster so role edits reflect immediately in the panel.
  const [users, setUsers] = useState(() => TEAM.map((m) => ({ ...m })));
  const [editing, setEditing] = useState(null);

  const changeRole = (name, role) => {
    setUsers((prev) => prev.map((u) => (u.name === name ? { ...u, role } : u)));
    setEditing(null);
  };

  return (
    <div className="grid-2 fade-in">
      <div>
        <div className="section-title">User management</div>
        <div className="admin-list">
          {users.map((m, i) => (
            <div
              key={m.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderBottom: i < users.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                position: 'relative',
              }}
            >
              <div style={{ position: 'relative' }}>
                <Avatar initial={m.name[0]} color={ROLE_COLORS[m.role]} size={30} />
                <div className="status-dot" style={{ background: statusColor(m.status) }} />
              </div>
              <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{m.name}</div>
              <span
                className="badge-pill"
                style={{
                  color: ROLE_COLORS[m.role],
                  background: `${ROLE_COLORS[m.role]}18`,
                  border: `1px solid ${ROLE_COLORS[m.role]}30`,
                  fontSize: 9,
                  cursor: 'pointer',
                }}
                onClick={() => setEditing(editing === m.name ? null : m.name)}
              >
                {m.role}
              </span>

              {editing === m.name && (
                <div className="role-dropdown">
                  {ROLES.map((r) => (
                    <div key={r} className="role-dropdown-item" onClick={() => changeRole(m.name, r)}>
                      <span style={{ color: ROLE_COLORS[r] }}>●</span> {r}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="section-title">Notice categories</div>
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--gold-border)', borderRadius: 'var(--radius)', padding: 16 }}>
          {CATEGORY_NAMES.map((c) => (
            <div className="cat-row" key={c}>
              <span style={{ fontSize: 13 }}>{c}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--text3)', cursor: 'pointer' }}>
                  <i className="ti ti-edit" style={{ fontSize: 14 }} />
                </span>
                <span style={{ fontSize: 11, color: 'var(--red)', cursor: 'pointer' }}>
                  <i className="ti ti-trash" style={{ fontSize: 14 }} />
                </span>
              </div>
            </div>
          ))}
          <button className="btn btn-ghost" style={{ width: '100%', marginTop: 12, padding: '8px 16px', fontSize: 12 }}>
            <i className="ti ti-plus" style={{ fontSize: 14 }} /> Add category
          </button>
        </div>

        <div className="section-title" style={{ marginTop: 24 }}>Moderation queue</div>
        <div className="card" style={{ cursor: 'default' }}>
          <div className="empty-state" style={{ padding: 20 }}>
            <i className="ti ti-check" style={{ fontSize: 24, color: 'var(--teal)' }} />
            <div style={{ fontSize: 13, marginTop: 8 }}>No flagged content</div>
          </div>
        </div>
      </div>
    </div>
  );
}
