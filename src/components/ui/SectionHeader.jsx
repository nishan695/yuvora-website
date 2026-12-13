import { HairlineExpand, LineMask, Reveal } from '../motion/MotionPrimitives';

/**
 * Editorial section header with small eyebrow label, consistent H2 scale, and optional summary.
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
      <div className="flex items-center justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          {index && (
            <span
              className={`font-mono text-[11px] font-medium tracking-[0.08em] tabular-nums ${
                isDark ? 'text-[var(--color-brand)]' : 'text-[var(--color-brand-strong)]'
              }`}
            >
              [{index}]
            </span>
          )}
          <span
            className={`type-eyebrow ${
              isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            {kicker}
          </span>
        </div>
      </div>

      <HairlineExpand dark={isDark} />

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2
          className={`type-h2 lg:col-span-7 ${
            isDark ? 'text-[var(--color-paper)]' : 'text-[var(--color-charcoal)]'
          }`}
        >
          <LineMask>{title}</LineMask>
        </h2>

        {summary && (
          <Reveal
            delay={0.08}
            className={`type-body lg:col-span-5 ${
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
