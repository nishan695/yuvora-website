import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { Reveal } from '../components/motion/MotionPrimitives';
import { SERVICE_PRACTICES } from '../data/services';

export function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our services"
        titleLines={['Software development', 'and practical IT solutions.']}
        summary="YUVORA TECH works with businesses to understand their needs and develop appropriate software or IT solutions."
        actions={
          <Button to="/contact" variant="primary">
            Discuss your requirements
          </Button>
        }
      />

      <section id="service-list" className="bg-white">
        <GridContainer className="section-y">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[var(--color-brand-strong)]">
              What we do
            </p>
            <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
              Technology work grounded in the business problem.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
            {SERVICE_PRACTICES.map((service, index) => (
              <Reveal key={service.id} className="py-8 sm:py-10">
                <article className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-[12px] font-medium text-[var(--color-brand-strong)]">
                      0{index + 1}
                    </span>
                    <h3 className="type-h3 mt-2 text-[var(--color-charcoal)]">
                      {service.title}
                    </h3>
                    <p className="type-supporting mt-2 text-[var(--color-slate-muted)]">
                      {service.scope}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8 lg:gap-8">
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                        The challenge
                      </p>
                      <p className="type-body mt-2 text-[var(--color-charcoal)]">
                        {service.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                        What we do
                      </p>
                      <p className="type-body mt-2 text-[var(--color-charcoal)]">
                        {service.description}
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                        How it helps
                      </p>
                      <p className="type-body mt-2 text-[var(--color-charcoal)]">
                        {service.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </GridContainer>
      </section>

      <section className="bg-[var(--color-paper)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            <h2 className="type-h2 text-[var(--color-charcoal)] lg:col-span-5">
              Not sure what kind of solution you need?
            </h2>
            <p className="type-lead max-w-2xl text-[var(--color-slate-muted)] lg:col-span-6 lg:col-start-7">
              Start with the business problem. We can discuss the requirements with you before
              deciding whether software development or another IT solution is appropriate.
            </p>
          </div>
        </GridContainer>
      </section>

      <ClosingCTABand
        kicker="Contact"
        title="Let's start with the problem you want to solve."
        description="Share a little about your business and the technology challenge you are facing."
        ctaLabel="Contact YUVORA TECH"
      />
    </>
  );
}
