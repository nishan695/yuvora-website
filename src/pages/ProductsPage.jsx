import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { ClosingCTABand } from '../components/ui/ClosingCTABand';
import { ProductMockupFrame } from '../components/products/ProductMockupFrame';
import { Reveal } from '../components/motion/MotionPrimitives';
import { PRODUCTS } from '../data/products';

export function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Our first software product"
        titleLines={['Introducing YUVORA POS.']}
        summary="YUVORA POS is the first proprietary software product from Yuvora Tech. It is intended for businesses with in-person sales workflows; specific industries and capabilities are not yet published."
        actions={
          <Button to="/contact" variant="primary">
            Ask about YUVORA POS
          </Button>
        }
      />

      <section className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          {PRODUCTS.map((product) => (
            <Reveal key={product.id}>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-brand-strong)]">
                    {product.status}
                  </p>
                  <h2 className="mt-3 text-[34px] font-bold leading-none tracking-[-0.04em] text-[var(--color-charcoal)] sm:text-[42px]">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-[14px] text-[var(--color-slate-muted)]">
                    {product.category}
                  </p>
                  <p className="mt-5 text-[16px] leading-[1.7] text-[var(--color-slate-muted)]">
                    {product.summary}
                  </p>

                  <dl className="mt-8 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
                    <div className="py-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                        Purpose
                      </dt>
                      <dd className="mt-2 text-[14px] leading-[1.65] text-[var(--color-charcoal)]">
                        {product.purpose}
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                        Intended audience
                      </dt>
                      <dd className="mt-2 text-[14px] leading-[1.65] text-[var(--color-charcoal)]">
                        {product.audience}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-8">
                  <ProductMockupFrame product={product} />
                </div>
              </div>
            </Reveal>
          ))}
        </GridContainer>
      </section>

      <ClosingCTABand
        kicker="Product enquiries"
        title="Interested in YUVORA POS?"
        description="Contact Yuvora Tech for verified product information as it becomes available."
        ctaLabel="Contact Yuvora Tech"
        theme="dark"
      />
    </>
  );
}
