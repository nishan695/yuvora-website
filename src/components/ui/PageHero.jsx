import { GridContainer } from '../layout/GridContainer';
import { LineMask, Reveal } from '../motion/MotionPrimitives';

/**
 * Art-directed page hero with strong typographic hierarchy and optional asymmetric visual slot.
 */
export function PageHero({
  kicker,
  titleLines = [],
  summary,
  actions,
  aside,
  theme = 'light',
  gridBackground = false,
}) {
  const isDark = theme === 'dark';

  return (
    <section
      className={`relative border-b ${
        isDark
          ? 'border-[var(--color-rule-dark)] bg-[var(--color-charcoal)] text-[var(--color-paper)]'
          : 'border-[var(--color-rule-light)] bg-[var(--color-paper)] text-[var(--color-charcoal)]'
      } ${
        gridBackground
          ? isDark
            ? 'bg-architectural-grid-dark'
            : 'bg-architectural-grid'
          : ''
      }`}
    >
      <GridContainer className="py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <Reveal delay={0.04}>
              <div
                className={`inline-flex items-center gap-2.5 border px-3 py-1 rounded-[2px] ${
                  isDark
                    ? 'border-[var(--color-rule-dark)] bg-[var(--color-charcoal-elevated)]'
                    : 'border-[var(--color-rule-light)] bg-[var(--color-paper-pure)]/90'
                }`}
              >
                <span className="h-1.5 w-1.5 bg-[var(--color-cobalt)]" />
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                    isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
                  }`}
                >
                  {kicker}
                </span>
              </div>
            </Reveal>

            <h1
              className={`mt-7 text-[40px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[54px] lg:text-[64px] ${
                isDark ? 'text-[var(--color-paper)]' : 'text-[var(--color-charcoal)]'
              }`}
            >
              {titleLines.map((line, idx) => (
                <LineMask key={line} delay={0.08 + idx * 0.06}>
                  {line}
                </LineMask>
              ))}
            </h1>

            {summary && (
              <Reveal delay={0.2}>
                <p
                  className={`mt-7 max-w-2xl text-[16px] leading-[1.68] sm:text-[18px] ${
                    isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
                  }`}
                >
                  {summary}
                </p>
              </Reveal>
            )}

            {actions && (
              <Reveal delay={0.26} className="mt-9 flex flex-wrap items-center gap-4">
                {actions}
              </Reveal>
            )}
          </div>

          {aside && (
            <Reveal delay={0.16} className="lg:col-span-5">
              {aside}
            </Reveal>
          )}
        </div>
      </GridContainer>
    </section>
  );
}
