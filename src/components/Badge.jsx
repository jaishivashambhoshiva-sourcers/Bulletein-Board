// Small pill/tag primitives used on cards and detail views.

// Coloured priority/status pill (tinted background + coloured text).
export function BadgePill({ label, color, style }) {
  return (
    <span
      className="badge-pill"
      style={{ color, background: `${color}18`, border: `1px solid ${color}30`, ...style }}
    >
      {label}
    </span>
  );
}

// Neutral grey category tag.
export function Tag({ label }) {
  return <span className="tag">{label}</span>;
}

// "Pinned" marker with a pin icon.
export function PinnedMark() {
  return (
    <span style={{ fontSize: 11, color: 'var(--gold)' }}>
      <i className="ti ti-pin" style={{ fontSize: 12 }} /> Pinned
    </span>
  );
}
