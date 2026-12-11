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
        kicker="Services · Nepal"
        titleLines={['Software development', 'and practical IT solutions.']}
        summary="YUVORA TECH works with businesses to understand their needs and develop appropriate software or IT solutions."
        actions={
          <Button to="/contact" variant="primary">
            Discuss your requirements
          </Button>
        }
      />

      <section id="service-list" className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[15px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)]">
              What we do
            </p>
            <h2 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--color-charcoal)] sm:text-[40px]">
              Technology work grounded in the business problem.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
            {SERVICE_PRACTICES.map((service, index) => (
              <Reveal key={service.id} className="py-9 sm:py-12">
                <article className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3">
                    <span className="font-mono text-[15px] text-[var(--color-brand-strong)]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-charcoal)] sm:text-[28px]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-slate-muted)]">
                      {service.scope}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-9 lg:gap-8">
                    <div>
                      <p className="font-mono text-[20px] uppercase tracking-[0.21em] text-[var(--color-slate-muted)]">
                        The challenge
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.7] text-[var(--color-charcoal)]">
                        {service.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[20px] uppercase tracking-[0.21em] text-[var(--color-slate-muted)]">
                        What we do
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.7] text-[var(--color-charcoal)]">
                        {service.description}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[20px] uppercase tracking-[0.21em] text-[var(--color-slate-muted)]">
                        How it helps
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.7] text-[var(--color-charcoal)]">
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
        <GridContainer className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-charcoal)] sm:text-[32px] lg:col-span-5">
              Not sure what kind of solution you need?
            </h2>
            <p className="max-w-2xl text-[16px] leading-[1.7] text-[var(--color-slate-muted)] lg:col-span-6 lg:col-start-7">
              Start with the business problem. We can discuss the requirements with you before
              deciding whether software development or another IT solution is appropriate.
            </p>
          </div>
        </GridContainer>
      </section>

      <ClosingCTABand
        kicker="Discuss your needs"
        title="Let's start with the problem you want to solve."
        description="Share a little about your business and the technology challenge you are facing."
        ctaLabel="Contact YUVORA TECH"
      />
    </>
  );
}
