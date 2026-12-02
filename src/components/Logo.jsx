// Round drafting emblem: a ring holding a rounded set-square with ruler ticks and a
// right-angle arc. Decorative: it always sits beside the business name. Accent follows the theme; pass `onDark` for light linework (header/footer).
export default function Logo({ className = 'h-10', onDark = false }) {
  const accent = onDark ? 'stroke-blueprint' : 'stroke-blueprint-dark dark:stroke-blueprint'
  return (
    <svg
      className={`${className} ${onDark ? 'text-white' : 'text-slate-700 dark:text-white'}`}
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
    >
      <circle cx="32" cy="32" r="29.500" stroke="currentColor" strokeWidth="3" />
      <path d="M19 47V17l30 30z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <g strokeWidth="2" strokeLinecap="round" className={accent}>
        <path d="M24 24h4M24 30h6M24 36h4M24 42h6" />
        <path d="M39 42.500a9 9 0 0 0-3-6" />
      </g>
    </svg>
  )
}
