// Thin progress bar used for acknowledgement and engagement rates.

export default function ProgressBar({ pct, color = 'var(--teal)' }) {
  const width = Math.max(0, Math.min(100, pct));
  return (
    <div className="progress-wrap">
      <div className="progress-fill" style={{ width: `${width}%`, background: color }} />
    </div>
  );
}
