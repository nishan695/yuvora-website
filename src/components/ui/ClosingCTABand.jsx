import { GridContainer } from '../layout/GridContainer';
import { Button } from './Button';
import { SocialLinks } from './SocialLinks';
import { COMPANY_INFO } from '../../data/company';

/**
 * Editorial closing band for directing visitors into a conversation.
 */
export function ClosingCTABand({
  kicker = 'Contact',
  title = 'What does your business need from technology?',
  description = 'Tell us what you are working through. We will discuss whether software development or an IT solution is the right fit.',
  ctaLabel = 'Contact YUVORA TECH',
  theme = 'dark',
  showContactChannels = false,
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
      <GridContainer className="section-y-compact">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p
              className={`type-eyebrow ${
                isDark ? 'text-[var(--color-brand)]' : 'text-[var(--color-brand-strong)]'
              }`}
            >
              {kicker}
            </p>
            <h2 className="type-h2 mt-3">{title}</h2>
            <p
              className={`type-body mt-4 max-w-2xl ${
                isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
              }`}
            >
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Button to="/contact" variant={isDark ? 'accent' : 'primary'}>
              {ctaLabel}
            </Button>
            <a
              href={`mailto:${COMPANY_INFO.contactEmail}`}
              className={`text-[13px] transition-colors ${
                isDark
                  ? 'text-[var(--color-slate-on-dark)] hover:text-[var(--color-brand)]'
                  : 'text-[var(--color-slate-muted)] hover:text-[var(--color-brand-strong)]'
              }`}
            >
              {COMPANY_INFO.location} · {COMPANY_INFO.contactEmail}
            </a>
          </div>
        </div>

        {showContactChannels && (
          <div
            className={`mt-8 flex flex-col justify-between gap-6 border-t pt-6 sm:flex-row sm:items-center ${
              isDark ? 'border-[var(--color-rule-dark)]' : 'border-[var(--color-rule-light)]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
              <a
                href={`mailto:${COMPANY_INFO.contactEmail}`}
                className={`transition-colors ${
                  isDark
                    ? 'text-[var(--color-paper)]/90 hover:text-[var(--color-brand)]'
                    : 'text-[var(--color-charcoal)] hover:text-[var(--color-brand-strong)]'
                }`}
              >
                {COMPANY_INFO.contactEmail}
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className={`transition-colors ${
                  isDark
                    ? 'text-[var(--color-paper)]/90 hover:text-[var(--color-brand)]'
                    : 'text-[var(--color-charcoal)] hover:text-[var(--color-brand-strong)]'
                }`}
              >
                {COMPANY_INFO.phone}
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium transition-colors ${
                  isDark
                    ? 'text-[var(--color-brand)] hover:underline'
                    : 'text-[var(--color-brand-strong)] hover:underline'
                }`}
              >
                WhatsApp chat
              </a>
            </div>

            <SocialLinks theme={theme} showLabels />
          </div>
        )}
      </GridContainer>
    </section>
  );
}
