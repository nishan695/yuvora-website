
import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { Reveal } from '../components/motion/MotionPrimitives';

// All six services
const SERVICES = [
  {
    id: 'custom-web-applications',
    title: 'Custom Web Applications',
    description:
      'We design and develop powerful, scalable web applications tailored to your business requirements. From custom business platforms to advanced management systems, we build secure and high-performing solutions that streamline operations and support long-term growth.',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'We create modern, user-friendly mobile applications for Android and iOS. Our focus is on intuitive experiences, smooth performance, and reliable functionality, helping businesses connect with customers and deliver value on every device.',
  },
  {
    id: 'web-design-ui-ux',
    title: 'Web Design & UI/UX',
    description:
      'We craft visually appealing, user-centered digital experiences that combine creativity with functionality. From wireframes and prototypes to responsive interfaces, we create intuitive designs that strengthen your brand and keep users engaged.',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'We build responsive, fast, and secure websites using modern web technologies. Whether you need a professional business website, an e-commerce platform, or a complex web solution, we transform your ideas into powerful digital experiences.',
  },
  {
    id: 'seo-digital-marketing',
    title: 'SEO & Digital Marketing',
    description:
      'We help your business grow online through strategic SEO and digital marketing solutions. From improving search engine rankings and organic traffic to building brand awareness and generating quality leads, we focus on measurable digital growth.',
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    description:
      'We bring ideas to life through creative and impactful visual designs. From brand identities and logos to social media creatives, promotional materials, and marketing graphics, we help your business communicate professionally and stand out.',
  },
];

export function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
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

      {/* Services Section */}
      <section id="service-list" className="bg-white">
        <GridContainer className="section-y">

          {/* Section Introduction */}
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[var(--color-brand-strong)]">
              What we do
            </p>

            <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
              Technology and creativity that move your business forward.
            </h2>

            <p className="type-body mt-4 text-[var(--color-slate-muted)]">
              Innovative digital products and creative solutions for business
              growth. We combine technology, strategy, and creativity to help
              businesses build, grow, and succeed in the digital world.
            </p>
          </div>

          {/* Problem, Approach & Outcome */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* The Problem */}
            <Reveal>
              <article className="h-full rounded-2xl border border-[var(--color-rule-light)] bg-white p-6 transition-all duration-300 hover:shadow-md">

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand-strong)]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v5m0 3h.01" />
                    </svg>
                  </span>

                  <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-brand-strong)]">
                    The Problem
                  </span>
                </div>

                <p className="type-body mt-5 leading-7 text-[var(--color-slate-muted)]">
                  Outdated technologies, inefficient workflows, and limited
                  digital presence can hold businesses back. Without the right
                  digital solutions, it becomes difficult to improve
                  productivity, reach customers, and compete in today's
                  evolving market.
                </p>
              </article>
            </Reveal>

            {/* Our Approach */}
            <Reveal>
              <article className="h-full rounded-2xl border border-[var(--color-rule-light)] bg-white p-6 transition-all duration-300 hover:shadow-md">

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-rule-light)] text-[var(--color-charcoal)]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M8 8l8 8m0-8-8 8" />
                    </svg>
                  </span>

                  <span className="rounded-full bg-[var(--color-rule-light)] px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-charcoal)]">
                    Our Approach
                  </span>
                </div>

                <p className="type-body mt-5 leading-7 text-[var(--color-slate-muted)]">
                  We combine innovative thinking, modern technologies, and
                  creative problem-solving to deliver solutions tailored to
                  your business. Our approach focuses on understanding your
                  goals, building reliable systems, and creating meaningful
                  digital experiences.
                </p>
              </article>
            </Reveal>

            {/* The Outcome */}
            <Reveal>
              <article className="h-full rounded-2xl border border-[var(--color-rule-light)] bg-white p-6 transition-all duration-300 hover:shadow-md">

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
                    The Outcome
                  </span>
                </div>

                <p className="type-body mt-5 leading-7 text-[var(--color-slate-muted)]">
                  Get digital solutions that improve efficiency, strengthen
                  your online presence, and create better customer experiences.
                  We help your business adapt to change, unlock new
                  opportunities, and achieve sustainable growth through
                  technology.
                </p>
              </article>
            </Reveal>

          </div>

          {/* Capabilities */}
          <div className="mt-16">

            <div className="border-b border-[var(--color-rule-light)] pb-3">
              <p className="type-eyebrow text-[var(--color-slate-muted)]">
                Capabilities
              </p>
            </div>

            {/* Service Cards */}
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">

              {SERVICES.map((service, index) => (
                <Reveal key={service.id}>
                  <article className="group h-full rounded-2xl border border-[var(--color-rule-light)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-strong)] hover:shadow-lg sm:p-7">

                    {/* Service Number */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-brand-soft)] text-sm font-bold text-[var(--color-brand-strong)] transition-colors duration-300 group-hover:bg-[var(--color-brand-strong)] group-hover:text-white">
                      0{index + 1}
                    </div>

                    {/* Service Title */}
                    <h3 className="type-h3 mt-5 text-[var(--color-charcoal)]">
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p className="type-body mt-3 leading-7 text-[var(--color-slate-muted)]">
                      {service.description}
                    </p>

                  </article>
                </Reveal>
              ))}

            </div>
          </div>

        </GridContainer>
      </section>

      {/* Consultation Section */}
      <section className="bg-[var(--color-paper)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">

            <h2 className="type-h2 text-[var(--color-charcoal)] lg:col-span-5">
              Not sure what kind of solution you need?
            </h2>

            <p className="type-lead max-w-2xl text-[var(--color-slate-muted)] lg:col-span-6 lg:col-start-7">
              Start with the business problem. We can discuss the requirements
              with you before deciding whether software development or another
              IT solution is appropriate.
            </p>

          </div>
        </GridContainer>
      </section>

      {/* Closing CTA */}
      <ClosingCTABand
        kicker="Contact"
        title="Let's start with the problem you want to solve."
        description="Share a little about your business and the technology challenge you are facing."
        ctaLabel="Contact YUVORA TECH"
      />

    </>
  );
}
