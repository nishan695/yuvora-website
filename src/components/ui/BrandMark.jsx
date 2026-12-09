/**
 * Architectural geometric wordmark and precision monogram for YUVORA TECH.
 */
export function BrandMark({ theme = 'light', compact = false }) {
  const isDark = theme === 'dark';

  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" fill={isDark ? 'var(--color-paper)' : 'var(--color-charcoal)'} />
        <path
          d="M7.5 8H12.2L16 14.8L19.8 8H24.5L18.1 18.8V24H13.9V18.8L7.5 8Z"
          fill={isDark ? 'var(--color-charcoal)' : 'var(--color-paper)'}
        />
        <rect x="21" y="21" width="3.5" height="3.5" fill="var(--color-cobalt)" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span
            className={`font-[var(--font-display)] text-[15px] font-semibold tracking-[0.07em] uppercase ${
              isDark ? 'text-[var(--color-paper)]' : 'text-[var(--color-charcoal)]'
            }`}
          >
            YUVORA
          </span>
          <span
            className={`font-[var(--font-display)] text-[15px] font-normal tracking-[0.07em] uppercase ${
              isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            TECH
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 font-mono text-[9px] tracking-[0.18em] uppercase ${
              isDark ? 'text-[var(--color-slate-on-dark)]/80' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            Software Products &amp; IT Solutions · Nepal
          </span>
        )}
      </span>
    </span>
  );
}
