const COLORS = ['#b85c3d', '#6f8f7b', '#c89b52', '#8e6f8f', '#4d6a82', '#a0584f'];

// Pastille avec les initiales du nom
export default function Avatar({ name = '?', size = 38 }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
  const color = COLORS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % COLORS.length];

  return (
    <span
      className="avatar"
      style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
