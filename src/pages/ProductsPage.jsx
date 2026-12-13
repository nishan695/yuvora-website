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
        summary="YUVORA POS is the first proprietary software product from YUVORA TECH. It is intended for businesses with in-person sales workflows; specific industries and capabilities are not yet published."
        actions={
          <Button to="/contact" variant="primary">
            Ask about YUVORA POS
          </Button>
        }
      />

      <section className="bg-white">
        <GridContainer className="section-y">
          {PRODUCTS.map((product) => (
            <Reveal key={product.id}>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="type-eyebrow text-[var(--color-brand-strong)]">
                    {product.status}
                  </p>
                  <h2 className="type-h2 mt-3 text-[var(--color-charcoal)]">
                    {product.name}
                  </h2>
                  <p className="type-supporting mt-2 text-[var(--color-slate-muted)]">
                    {product.category}
                  </p>
                  <p className="type-body mt-4 text-[var(--color-slate-muted)]">
                    {product.summary}
                  </p>

                  <dl className="mt-6 divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
                    <div className="py-4">
                      <dt className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                        Purpose
                      </dt>
                      <dd className="type-supporting mt-1.5 text-[var(--color-charcoal)]">
                        {product.purpose}
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="text-[13px] font-semibold text-[var(--color-slate-muted)]">
                        Intended audience
                      </dt>
                      <dd className="type-supporting mt-1.5 text-[var(--color-charcoal)]">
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
        description="Contact YUVORA TECH for verified product information as it becomes available."
        ctaLabel="Contact YUVORA TECH"
        theme="dark"
      />
    </>
  );
}
