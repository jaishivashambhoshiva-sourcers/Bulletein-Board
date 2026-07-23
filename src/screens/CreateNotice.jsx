// Create notice (Prompt 7): 5-field form with dynamic approval routing, live
// validation, and a contextual success state.

import { useApp } from '../context/AppContext.jsx';
import { FORM_CATEGORIES, PRIORITIES } from '../constants/categories.js';
import { needsApproval } from '../constants/permissions.js';

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default function CreateNotice() {
  const { state, navigate, updateCreate, submitCreate, resetCreate } = useApp();
  const f = state.createForm;
  const approvalRequired = needsApproval(state.role, f.priority);

  if (f.submitted) {
    return (
      <div className="success-state fade-in">
        <div className="success-icon">
          <i className="ti ti-check" style={{ fontSize: 30, color: 'var(--teal)' }} />
        </div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
          {approvalRequired ? 'Submitted for approval' : 'Notice published!'}
        </h2>
        <p style={{ color: 'var(--text3)', fontSize: 14, marginBottom: 24 }}>
          {approvalRequired
            ? 'Your notice will be reviewed by a Director or Admin.'
            : 'Your notice is now live. All team members have been notified.'}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-ghost" onClick={resetCreate}>Create another</button>
          <button className="btn btn-primary" onClick={() => navigate('feed')}>View feed</button>
        </div>
      </div>
    );
  }

  const canSubmit = f.title.trim() && f.body.trim();

  return (
    <div style={{ maxWidth: 620 }} className="fade-in">
      <div style={{ marginBottom: 20 }}>
        <label className="field-label">Title</label>
        <input
          className="input"
          placeholder="Enter notice title..."
          value={f.title}
          onChange={(e) => updateCreate('title', e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label className="field-label">Body</label>
        <textarea
          className="input"
          placeholder="Write your notice content..."
          value={f.body}
          onChange={(e) => updateCreate('body', e.target.value)}
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div>
          <label className="field-label">Category</label>
          <select
            className="select"
            style={{ width: '100%' }}
            value={f.category}
            onChange={(e) => updateCreate('category', e.target.value)}
          >
            {FORM_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label">Priority</label>
          <select
            className="select"
            style={{ width: '100%' }}
            value={f.priority}
            onChange={(e) => updateCreate('priority', e.target.value)}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{cap(p)}</option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="check-row"
        style={{
          padding: '14px 18px',
          background: 'rgba(255,255,255,0.02)',
          borderRadius: 10,
          border: '1px solid var(--gold-border)',
          marginBottom: 20,
        }}
      >
        <span>Pin this notice to the top of the board</span>
        <input
          type="checkbox"
          checked={f.pinned}
          onChange={(e) => updateCreate('pinned', e.target.checked)}
        />
      </div>

      {approvalRequired && (
        <div className="warning-box">
          <i className="ti ti-alert-triangle" style={{ fontSize: 16 }} /> This notice will require Director
          or Admin approval before publishing.
        </div>
      )}

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn-ghost" onClick={() => navigate('dashboard')}>Cancel</button>
        <button
          className="btn btn-primary"
          onClick={submitCreate}
          style={canSubmit ? undefined : { opacity: 0.5, pointerEvents: 'none' }}
        >
          {approvalRequired ? 'Submit for approval' : 'Publish notice'}
        </button>
      </div>
    </div>
  );
}
