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
        <GridContainer className="py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-slate-muted)]">
                  <span className="h-px w-8 bg-[var(--color-brand)]" />
                  Technology company · Nepal
                </p>
              </Reveal>

              <h1 className="mt-8 text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--color-charcoal)] sm:text-[58px] lg:text-[70px]">
                <LineMask>Technology built around</LineMask>
                <LineMask delay={0.08}>real business needs.</LineMask>
              </h1>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-xl text-[16px] leading-[1.7] text-[var(--color-slate-muted)] sm:text-[18px]">
                  YUVORA TECH builds practical software products and digital solutions that help
                  businesses simplify operations and move forward.
                </p>
              </Reveal>

              <Reveal delay={0.22} className="mt-9 flex flex-wrap items-center gap-4">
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
                aria-label="Discover YUVORA POS, Yuvora Tech's first product"
                className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[var(--color-charcoal)] p-7 text-[var(--color-paper)] sm:min-h-[380px] sm:p-9"
              >
                <div className="absolute inset-y-0 right-[18%] w-px bg-white/15" aria-hidden="true" />
                <div className="absolute right-8 top-[27%] h-28 w-28 border border-white/20 sm:right-12 sm:h-36 sm:w-36" aria-hidden="true" />
                <div className="absolute right-16 top-[37%] h-10 w-10 bg-[var(--color-brand)] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 sm:right-24 sm:top-[40%] sm:h-14 sm:w-14" aria-hidden="true" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-[var(--color-slate-on-dark)]">
                    Yuvora Tech · First product
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <div className="relative z-10 mt-24">
                  <p className="font-mono text-[11px] text-[var(--color-slate-on-dark)]">
                    Point-of-sale software
                  </p>
                  <p className="mt-2 font-[var(--font-display)] text-[34px] font-semibold uppercase leading-none tracking-[-0.04em] sm:text-[42px]">
                    YUVORA
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-[76px] font-bold uppercase leading-[0.9] tracking-[-0.065em] text-[var(--color-brand)] sm:text-[96px]">
                    POS
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </GridContainer>
      </section>

      <section className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)] lg:col-span-3">
              About Yuvora Tech
            </p>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--color-charcoal)] sm:text-[38px]">
                A Nepal-based technology company developing software products and providing IT
                solutions to businesses.
              </h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-[var(--color-slate-muted)]">
                Our first proprietary product is YUVORA POS. Alongside product development, we
                provide IT solutions for business needs.
              </p>
              <Link
                to="/company"
                className="mt-6 inline-flex items-center gap-2 font-sans text-[14px] font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-brand-strong)]"
              >
                Learn about us <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="border-y border-[var(--color-rule-light)] bg-[var(--color-paper)]">
        <GridContainer className="py-20 sm:py-24 lg:py-28">
          <SectionHeader
            kicker="Services"
            title="Practical technology for business challenges."
            summary="We develop software and provide IT solutions based on the needs a business brings to us."
          />

          <StaggerGroup className="mt-12 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
            {SERVICE_PRACTICES.map((service, index) => (
              <StaggerItem key={service.id}>
                <Link
                  to="/services"
                  className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/70 sm:gap-6 sm:py-8 lg:grid-cols-12 lg:items-center lg:px-4"
                >
                  <span className="font-mono text-[12px] text-[var(--color-brand-strong)] lg:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="lg:col-span-4">
                    <h3 className="text-[20px] font-semibold text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-brand-strong)] sm:text-[22px]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--color-slate-muted)]">
                      {service.scope}
                    </p>
                  </div>
                  <p className="text-[14px] leading-[1.7] text-[var(--color-slate-muted)] lg:col-span-6">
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
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-slate-on-dark)]">
                First proprietary product
              </p>
              <h2 className="mt-4 text-[42px] font-bold leading-none tracking-[-0.04em] sm:text-[56px]">
                {FEATURED_PRODUCT.name}
              </h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[var(--color-slate-on-dark)]">
                {FEATURED_PRODUCT.purpose}
              </p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button to="/products" variant="accent">
                Discover YUVORA POS
              </Button>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule-dark)] pt-4 font-mono text-[12px] text-[var(--color-slate-on-dark)]">
            <span>{FEATURED_PRODUCT.category}</span>
            <span>In-house product</span>
          </div>
        </GridContainer>
      </section>

      <section className="bg-[var(--color-paper)]">
        <GridContainer className="py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)]">
                Our approach
              </p>
              <h2 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--color-charcoal)] sm:text-[40px]">
                Understand the need. Choose technology with care.
              </h2>
            </div>
            <div className="grid grid-cols-1 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)] md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-8">
              {COMPANY_INFO.principles.map((principle) => (
                <Reveal
                  key={principle.index}
                  className="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0"
                >
                  <span className="font-mono text-[11px] text-[var(--color-brand-strong)]">
                    {principle.index}
                  </span>
                  <h3 className="mt-3 text-[18px] font-semibold text-[var(--color-charcoal)]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[var(--color-slate-muted)]">
                    {principle.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </GridContainer>
      </section>

      <section className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-muted)]">
        <GridContainer className="py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)]">
                Selected work
              </p>
              <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[var(--color-charcoal)] sm:text-[32px]">
                We do not yet have public client case studies to share.
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-[var(--color-slate-muted)]">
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
