import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { Reveal } from '../components/motion/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { FOUNDERS } from '../data/founders';

function TeamMemberCard({ member, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group flex h-full flex-col">
        <figure className="flex h-full flex-col">
          <div className="relative aspect-[4/5] overflow-hidden border border-[var(--color-rule-light)] bg-[var(--color-paper-muted)] transition-colors duration-300 group-hover:border-[var(--color-brand-strong)]/50">
            <img
              src={member.photoUrl}
              alt={member.photoAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 border border-white/25 bg-[var(--color-charcoal)]/80 px-2 py-0.5 font-mono text-[11px] text-[var(--color-paper)]"
            >
              0{index + 1}
            </span>
          </div>

          <figcaption className="mt-4 flex flex-1 flex-col border-t border-[var(--color-rule-light)] pt-4 transition-colors duration-300 group-hover:border-[var(--color-brand)]">
            <h3 className="type-h3 text-[var(--color-charcoal)]">{member.name}</h3>
            <p className="type-supporting mt-1 font-medium text-[var(--color-brand-strong)]">
              {member.designation}
            </p>
            <p className="type-supporting mt-3 text-[var(--color-slate-muted)]">
              {member.biography}
            </p>
          </figcaption>
        </figure>
      </article>
    </Reveal>
  );
}

export function CompanyPage() {
  const founders = FOUNDERS.filter((member) =>
    member.designation.startsWith('Co-Founder'),
  );
  const otherTeamMembers = FOUNDERS.filter(
    (member) => !member.designation.startsWith('Co-Founder'),
  );
  return (
    <>
      <PageHero
        kicker="About YUVORA TECH"
        titleLines={['A technology company', 'building for real needs.']}
        summary={COMPANY_INFO.summary}
      />

      <section className="bg-white">
        <GridContainer className="section-y">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-eyebrow text-[var(--color-brand-strong)]">
                About YUVORA TECH
              </p>
              <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
                Ambitious in outlook. Practical in approach.
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-7 lg:col-start-6">
              <p className="type-body text-[var(--color-slate-muted)]">
                We are a Nepal-based technology company developing our own software products and
                providing IT solutions to businesses.
              </p>
              <p className="type-body text-[var(--color-slate-muted)]">
                We are building YUVORA TECH with a long-term ambition: to create useful technology
                from Nepal and earn trust through the quality and relevance of our work.
              </p>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="section-y">
          <SectionHeader
            kicker="Mission & vision"
            title="Useful technology, built with purpose."
          />

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal className="border-t-2 border-[var(--color-brand)] pt-5">
              <p className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                Our mission
              </p>
              <p className="type-h3 mt-3 max-w-lg text-[var(--color-charcoal)]">
                {COMPANY_INFO.mission}
              </p>
            </Reveal>
            <Reveal className="border-t-2 border-[var(--color-rule-strong)] pt-5" delay={0.08}>
              <p className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                Our vision
              </p>
              <p className="type-h3 mt-3 max-w-lg text-[var(--color-charcoal)]">
                {COMPANY_INFO.vision}
              </p>
            </Reveal>
          </div>
        </GridContainer>
      </section>

      <section className="bg-white">
        <GridContainer className="section-y">
          <SectionHeader
            kicker="Our approach"
            title="Technology should serve the work, not distract from it."
            summary="We aim to understand the need first, choose an appropriate solution, and keep the result practical."
          />

          <div className="mt-8 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)] md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {COMPANY_INFO.principles.map((principle) => (
              <Reveal key={principle.index} className="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                <span className="font-mono text-[12px] font-medium text-[var(--color-brand-strong)]">
                  {principle.index}
                </span>
                <h3 className="type-h4 mt-3 text-[var(--color-charcoal)]">
                  {principle.title}
                </h3>
                <p className="type-supporting mt-2 text-[var(--color-slate-muted)]">
                  {principle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </GridContainer>
      </section>

      <section
        id="our-team"
        className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]"
      >
        <GridContainer className="section-y">
          <SectionHeader
            kicker="Our team"
            title="The People Behind YUVORA TECH"
            summary="YUVORA TECH is led by four founders across software engineering, interface design, and project delivery, with marketing helping connect our work with the businesses we serve."
          />

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {founders.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </div>

          {otherTeamMembers.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {otherTeamMembers.map((member, index) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  index={founders.length + index}
                />
              ))}
            </div>
          )}
        </GridContainer>
      </section>

      <section className="bg-[var(--color-charcoal)] text-[var(--color-paper)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="type-eyebrow text-[var(--color-slate-on-dark)]">
                Based in Nepal
              </p>
              <h2 className="type-h2 mt-2 text-[var(--color-paper)]">
                {COMPANY_INFO.location}
              </h2>
            </div>
            <div className="border-t border-[var(--color-rule-dark)] pt-4 sm:col-span-1 lg:col-span-3 lg:col-start-7">
              <p className="text-[13px] text-[var(--color-slate-on-dark)]">
                Company
              </p>
              <p className="type-body mt-2 font-medium">{COMPANY_INFO.name}</p>
            </div>
            <div className="border-t border-[var(--color-rule-dark)] pt-4 lg:col-span-3">
              <p className="text-[13px] text-[var(--color-slate-on-dark)]">
                Local time
              </p>
              <p className="type-body mt-2">{COMPANY_INFO.timezone}</p>
            </div>
          </div>
        </GridContainer>
      </section>

      <ClosingCTABand
        theme="light"
        kicker="Contact"
        title="Have a business problem technology could help solve?"
        description="Tell us what you need, and we can start a practical conversation."
        ctaLabel="Contact YUVORA TECH"
      />
    </>
  );
}
