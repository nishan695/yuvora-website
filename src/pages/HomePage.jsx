import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GridContainer } from '../components/layout/GridContainer';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { LineMask, Reveal, StaggerGroup, StaggerItem } from '../components/motion/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { SERVICE_PRACTICES } from '../data/services';
import { PRODUCTS } from '../data/products';

const FEATURED_PRODUCT = PRODUCTS[0];

export function HomePage() {
  return (
    <>
      <section className="border-b border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="type-eyebrow flex items-center gap-3 text-[var(--color-slate-muted)]">
                  <span className="h-px w-8 bg-[var(--color-brand)]" aria-hidden="true" />
                  Technology company · Nepal
                </p>
              </Reveal>

              <h1 className="type-h1 mt-6 text-[var(--color-charcoal)]">
                <LineMask>Technology built around</LineMask>
                <LineMask delay={0.08}>real business needs.</LineMask>
              </h1>

              <Reveal delay={0.16}>
                <p className="type-lead mt-5 max-w-xl text-[var(--color-slate-muted)]">
                  YUVORA TECH builds practical software products and digital solutions that help
                  businesses simplify operations and move forward.
                </p>
              </Reveal>

              <Reveal delay={0.22} className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/services" variant="primary">
                  Explore our services
                </Button>
                <Button to="/products" variant="outline">
                  Discover our products
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-5">
              <Link
                to="/products"
                aria-label="Discover YUVORA POS, YUVORA TECH's first product"
                className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[var(--color-charcoal)] p-6 text-[var(--color-paper)] sm:min-h-[340px] sm:p-8"
              >
                <div className="absolute inset-y-0 right-[18%] w-px bg-white/15" aria-hidden="true" />
                <div
                  className="absolute right-8 top-[26%] h-24 w-24 border border-white/20 sm:right-12 sm:h-32 sm:w-32"
                  aria-hidden="true"
                />
                <div
                  className="absolute right-14 top-[36%] h-10 w-10 bg-[var(--color-brand)] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 sm:right-20 sm:top-[38%] sm:h-12 sm:w-12"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="text-[13px] font-medium text-[var(--color-slate-on-dark)]">
                    YUVORA TECH · First product
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <div className="relative z-10 mt-16 sm:mt-20">
                  <p className="text-[13px] text-[var(--color-slate-on-dark)]">
                    Point-of-sale software
                  </p>
                  <p className="mt-2 font-[var(--font-display)] text-[28px] font-semibold leading-none tracking-[-0.03em] sm:text-[34px]">
                    YUVORA
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-[64px] font-bold leading-[0.9] tracking-[-0.05em] text-[var(--color-brand)] sm:text-[80px]">
                    POS
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </GridContainer>
      </section>

      <section className="bg-white">
        <GridContainer className="section-y">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <p className="type-eyebrow text-[var(--color-brand-strong)] lg:col-span-3">
              About YUVORA TECH
            </p>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="type-h2 text-[var(--color-charcoal)]">
                A Nepal-based technology company developing software products and providing IT
                solutions to businesses.
              </h2>
              <p className="type-body mt-4 max-w-2xl text-[var(--color-slate-muted)]">
                Our first proprietary product is YUVORA POS. Alongside product development, we
                provide IT solutions for business needs.
              </p>
              <Link
                to="/company"
                className="mt-6 inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
              >
                <span>Learn about us</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="section-y">
          <SectionHeader
            kicker="Our services"
            title="Practical technology for business challenges."
            summary="We develop software and provide IT solutions based on the needs a business brings to us."
          />

          <StaggerGroup className="mt-10 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
            {SERVICE_PRACTICES.map((service, index) => (
              <StaggerItem key={service.id}>
                <Link
                  to="/services"
                  className="group grid grid-cols-1 gap-4 py-6 transition-colors hover:bg-white/70 sm:gap-6 sm:py-8 lg:grid-cols-12 lg:items-center lg:px-4"
                >
                  <span className="font-mono text-[13px] font-medium text-[var(--color-brand-strong)] lg:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="lg:col-span-4">
                    <h3 className="type-h3 text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-brand-strong)]">
                      {service.title}
                    </h3>
                    <p className="type-supporting mt-1 text-[var(--color-slate-muted)]">
                      {service.scope}
                    </p>
                  </div>
                  <p className="type-body text-[var(--color-slate-muted)] lg:col-span-6">
                    {service.summary}
                  </p>
                  <ArrowRight
                    size={17}
                    strokeWidth={1.6}
                    className="hidden text-[var(--color-slate-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-brand-strong)] lg:col-span-1 lg:block"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-8 flex justify-end">
            <Button to="/services" variant="editorial">
              View services
            </Button>
          </div>
        </GridContainer>
      </section>

      <section className="bg-[var(--color-charcoal)] text-[var(--color-paper)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="type-eyebrow text-[var(--color-slate-on-dark)]">
                First proprietary product
              </p>
              <h2 className="type-h2 mt-3 text-[var(--color-paper)]">
                {FEATURED_PRODUCT.name}
              </h2>
              <p className="type-body mt-4 max-w-2xl text-[var(--color-slate-on-dark)]">
                {FEATURED_PRODUCT.purpose}
              </p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button to="/products" variant="accent">
                Discover YUVORA POS
              </Button>
            </div>
          </div>
          <div className="type-supporting mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule-dark)] pt-4 text-[var(--color-slate-on-dark)]">
            <span>{FEATURED_PRODUCT.category}</span>
            <span>In-house product</span>
          </div>
        </GridContainer>
      </section>

      <section className="bg-[var(--color-paper)]">
        <GridContainer className="section-y">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="type-eyebrow text-[var(--color-brand-strong)]">
                Our approach
              </p>
              <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
                Understand the need. Choose technology with care.
              </h2>
            </div>
            <div className="grid grid-cols-1 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)] md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-8">
              {COMPANY_INFO.principles.map((principle) => (
                <Reveal
                  key={principle.index}
                  className="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0"
                >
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
          </div>
        </GridContainer>
      </section>

      <section className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-muted)]">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="type-eyebrow text-[var(--color-brand-strong)]">
                Selected work
              </p>
              <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
                We do not yet have public client case studies to share.
              </h2>
              <p className="type-body mt-3 max-w-2xl text-[var(--color-slate-muted)]">
                The work we can share today is YUVORA POS, our first in-house product. We will add
                client projects here when approved examples are available.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button to="/products" variant="outline">
                View YUVORA POS
              </Button>
            </div>
          </div>
        </GridContainer>
      </section>

      <ClosingCTABand
        kicker="Contact"
        title="Tell us what your business needs from technology."
        description="Get in touch to discuss software development or an IT solution for your business."
        ctaLabel="Contact YUVORA TECH"
        showContactChannels
      />
    </>
  );
}
