import { GridContainer } from '../layout/GridContainer';
import { Button } from './Button';
import { COMPANY_INFO } from '../../data/company';

/**
 * Editorial closing band for directing visitors into a scoped technical conversation.
 */
export function ClosingCTABand({
  kicker = 'Start a Conversation',
  title = 'What does your business need from technology?',
  description = 'Tell us what you are working through. We will discuss whether software development or an IT solution is the right fit.',
  ctaLabel = 'Contact Yuvora Tech',
  theme = 'dark',
}) {
  const isDark = theme === 'dark';

  return (
    <section
      className={
        isDark
          ? 'border-t border-[var(--color-rule-dark)] bg-[var(--color-charcoal)] text-[var(--color-paper)]'
          : 'border-t border-[var(--color-rule-light)] bg-[var(--color-paper-muted)]/70 text-[var(--color-charcoal)]'
      }
    >
      <GridContainer className="py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                isDark ? 'text-[var(--color-cobalt-bright)]' : 'text-[var(--color-cobalt)]'
              }`}
            >
              {kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] sm:text-4xl lg:text-[42px]">
              {title}
            </h2>
            <p
              className={`mt-4 max-w-2xl text-[15px] leading-[1.65] ${
                isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
              }`}
            >
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Button to="/contact" variant={isDark ? 'accent' : 'primary'}>
              {ctaLabel}
            </Button>
            <span
              className={`font-mono text-[11px] tracking-[0.08em] ${
                isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
              }`}
            >
              {COMPANY_INFO.origin} · {COMPANY_INFO.contactEmail}
            </span>
          </div>
        </div>
      </GridContainer>
    </section>
  );
}
