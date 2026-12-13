import { GridContainer } from '../layout/GridContainer';
import { LineMask, Reveal } from '../motion/MotionPrimitives';

/**
 * Editorial page hero with consistent scale and optional asymmetric visual slot.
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
      <GridContainer className="section-y-compact">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <Reveal delay={0.04}>
              <div
                className={`inline-flex items-center gap-2 rounded-[2px] border px-3 py-1 ${
                  isDark
                    ? 'border-[var(--color-rule-dark)] bg-[var(--color-charcoal-elevated)]'
                    : 'border-[var(--color-rule-light)] bg-[var(--color-paper-pure)]/90'
                }`}
              >
                <span className="h-1.5 w-1.5 bg-[var(--color-brand)]" aria-hidden="true" />
                <span
                  className={`type-eyebrow ${
                    isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
                  }`}
                >
                  {kicker}
                </span>
              </div>
            </Reveal>

            <h1
              className={`type-h1 mt-5 ${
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
                  className={`type-lead mt-5 max-w-2xl ${
                    isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
                  }`}
                >
                  {summary}
                </p>
              </Reveal>
            )}

            {actions && (
              <Reveal delay={0.26} className="mt-7 flex flex-wrap items-center gap-4">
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
