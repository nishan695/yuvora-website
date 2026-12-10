/**
 * Architectural geometric wordmark and precision monogram for YUVORA TECH.
 */
export function BrandMark({ theme = 'light', compact = false }) {
  const isDark = theme === 'dark';

  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      <img
        src="/favicon.png"
        alt=""
        width="30"
        height="30"
        className="shrink-0 rounded-[6px]"
      />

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
