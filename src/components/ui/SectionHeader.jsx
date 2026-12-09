import { HairlineExpand, LineMask, Reveal } from '../motion/MotionPrimitives';

/**
 * Editorial section header with index numeral, kicker, bold display title, and optional margin summary.
 */
export function SectionHeader({
  index,
  kicker,
  title,
  summary,
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4 pb-4">
        <div className="flex items-center gap-3">
          {index && (
            <span
              className={`font-mono text-[11px] font-medium tracking-[0.12em] tabular-nums ${
                isDark ? 'text-[var(--color-cobalt-bright)]' : 'text-[var(--color-cobalt)]'
              }`}
            >
              [{index}]
            </span>
          )}
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
              isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            {kicker}
          </span>
        </div>
      </div>

      <HairlineExpand dark={isDark} />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          className={`lg:col-span-7 text-3xl font-semibold leading-[1.03] sm:text-4xl lg:text-[46px] ${
            isDark ? 'text-[var(--color-paper)]' : 'text-[var(--color-charcoal)]'
          }`}
        >
          <LineMask>{title}</LineMask>
        </h2>

        {summary && (
          <Reveal
            delay={0.08}
            className={`lg:col-span-5 text-[15px] leading-[1.65] ${
              isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            {summary}
          </Reveal>
        )}
      </div>
    </div>
  );
}
