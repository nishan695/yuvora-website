import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { Reveal } from '../components/motion/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { FOUNDERS } from '../data/founders';

function getFounderInitials(name) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export function CompanyPage() {
  return (
    <>
      <PageHero
        kicker={`About YUVORA TECH · ${COMPANY_INFO.origin}`}
        titleLines={['A technology company', 'building for real needs.']}
        summary={COMPANY_INFO.summary}
      />

      <section className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)]">
                Who we are
              </p>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--color-charcoal)] sm:text-[38px]">
                Ambitious in outlook. Practical in approach.
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7 lg:col-start-6">
              <p className="text-[16px] leading-[1.75] text-[var(--color-slate-muted)]">
                We are a Nepal-based technology company developing our own software products and
                providing IT solutions to businesses.
              </p>
              <p className="text-[16px] leading-[1.75] text-[var(--color-slate-muted)]">
                We are building YUVORA TECH with a long-term ambition: to create useful technology
                from Nepal and earn trust through the quality and relevance of our work.
              </p>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <SectionHeader
            kicker="Mission & vision"
            title="Useful technology, built with purpose."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal className="border-t-2 border-[var(--color-brand)] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-slate-muted)]">
                Our mission
              </p>
              <p className="mt-3 max-w-lg text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-charcoal)] sm:text-[30px]">
                {COMPANY_INFO.mission}
              </p>
            </Reveal>
            <Reveal className="border-t-2 border-[var(--color-rule-strong)] pt-5" delay={0.08}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-slate-muted)]">
                Our vision
              </p>
              <p className="mt-3 max-w-lg text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--color-charcoal)] sm:text-[30px]">
                {COMPANY_INFO.vision}
              </p>
            </Reveal>
          </div>
        </GridContainer>
      </section>

      <section className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <SectionHeader
            kicker="Our approach"
            title="Technology should serve the work, not distract from it."
            summary="We aim to understand the need first, choose an appropriate solution, and keep the result practical."
          />

          <div className="mt-10 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)] md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {COMPANY_INFO.principles.map((principle) => (
              <Reveal key={principle.index} className="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                <span className="font-mono text-[11px] text-[var(--color-brand-strong)]">
                  {principle.index}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold text-[var(--color-charcoal)]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-[var(--color-slate-muted)]">
                  {principle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </GridContainer>
      </section>

      <section className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <SectionHeader
            kicker="Our founders"
            title="The People Behind YUVORA"
            summary="YUVORA TECH is built by a team of four founders with complementary responsibilities across product development and project management. We share a common ambition: to create useful technology and build solutions that address real-world needs."
          />

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {FOUNDERS.map((founder, index) => (
              <Reveal key={founder.id} delay={index * 0.06}>
                <article className="group">
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-paper-muted)]">
                      {founder.photoUrl ? (
                        <img
                          src={founder.photoUrl}
                          alt={founder.photoAlt || `${founder.name}, ${founder.designation}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={`Portrait placeholder for ${founder.name}`}
                          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--color-paper-muted)] transition-colors duration-300 group-hover:bg-white"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-4 border border-[var(--color-rule-light)]"
                          />
                          <span
                            aria-hidden="true"
                            className="font-display text-[64px] font-semibold tracking-[-0.06em] text-[var(--color-brand)]/35 transition-transform duration-300 motion-safe:group-hover:scale-105 sm:text-[72px]"
                          >
                            {getFounderInitials(founder.name)}
                          </span>
                          <span className="absolute bottom-7 left-7 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                            Portrait placeholder
                          </span>
                          <span className="absolute right-7 top-7 font-mono text-[10px] tracking-[0.12em] text-[var(--color-slate-muted)]">
                            0{index + 1}
                          </span>
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-5 border-t border-[var(--color-rule-light)] pt-4">
                      <h3 className="font-display text-[21px] font-semibold tracking-[-0.03em] text-[var(--color-charcoal)]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase leading-[1.6] tracking-[0.08em] text-[var(--color-brand-strong)]">
                        {founder.designation}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.7] text-[var(--color-slate-muted)]">
                        {founder.biography}
                      </p>
                      {founder.linkedinUrl && (
                        <a
                          href={founder.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex text-[13px] font-semibold text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                        >
                          LinkedIn
                          <span className="sr-only"> profile for {founder.name}</span>
                        </a>
                      )}
                    </figcaption>
                  </figure>
                </article>
              </Reveal>
            ))}
          </div>
        </GridContainer>
      </section>

      <section className="bg-[var(--color-charcoal)] text-[var(--color-paper)]">
        <GridContainer className="py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-slate-on-dark)]">
                Based in Nepal
              </p>
              <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.025em] sm:text-[30px]">
                {COMPANY_INFO.origin}
              </h2>
            </div>
            <div className="border-t border-[var(--color-rule-dark)] pt-4 sm:col-span-1 lg:col-span-3 lg:col-start-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-on-dark)]">
                Company
              </p>
              <p className="mt-2 text-[14px]">{COMPANY_INFO.legalName}</p>
            </div>
            <div className="border-t border-[var(--color-rule-dark)] pt-4 lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-on-dark)]">
                Local time
              </p>
              <p className="mt-2 text-[14px]">{COMPANY_INFO.timezone}</p>
            </div>
          </div>
        </GridContainer>
      </section>

      <ClosingCTABand
        theme="light"
        kicker="Get in touch"
        title="Have a business problem technology could help solve?"
        description="Tell us what you need, and we can start a practical conversation."
        ctaLabel="Contact YUVORA TECH"
      />
    </>
  );
}
