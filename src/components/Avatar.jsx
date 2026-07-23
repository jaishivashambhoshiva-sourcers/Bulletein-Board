// Circular avatar with a role-coloured tint and an initial letter.

export default function Avatar({ initial, color = '#C9A96E', size = 36, fontSize, style, children }) {
  const s = {
    width: size,
    height: size,
    fontSize: fontSize || Math.round(size * 0.4),
    background: `${color}20`,
    border: `1px solid ${color}40`,
    color,
    ...style,
  };
  return (
    <div className="avatar" style={s}>
      {children ?? initial}
    </div>
  );
}
