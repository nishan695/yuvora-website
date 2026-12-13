/**
 * Displays a verified product screenshot or an honest preview placeholder.
 */
export function ProductMockupFrame({ product, theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <figure
      className={`overflow-hidden border ${
        isDark
          ? 'border-[var(--color-rule-dark)] bg-[var(--color-charcoal)]'
          : 'border-[var(--color-rule-light)] bg-[var(--color-paper-muted)]'
      }`}
    >
      {product.screenshotSrc ? (
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={product.screenshotSrc}
            alt={`${product.name} interface`}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          className={`flex aspect-[16/10] min-h-[260px] flex-col justify-between p-6 sm:min-h-[340px] sm:p-8 ${
            isDark ? 'bg-[var(--color-charcoal)]' : 'bg-[var(--color-paper-muted)]'
          }`}
        >
          <p
            className={`type-eyebrow ${
              isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
            }`}
          >
            Product preview
          </p>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p
                className={`type-h2 ${
                  isDark ? 'text-[var(--color-paper)]' : 'text-[var(--color-charcoal)]'
                }`}
              >
                {product.name}
              </p>
              <p
                className={`type-supporting mt-3 max-w-md ${
                  isDark ? 'text-[var(--color-slate-on-dark)]' : 'text-[var(--color-slate-muted)]'
                }`}
              >
                Verified product images will be added when available. This panel does not depict
                product functionality.
              </p>
            </div>
            <span className="hidden h-12 w-12 shrink-0 bg-[var(--color-brand)] sm:block" aria-hidden="true" />
          </div>
        </div>
      )}
      {product.screenshotSrc && (
        <figcaption
          className={`type-supporting border-t px-4 py-3 ${
            isDark
              ? 'border-[var(--color-rule-dark)] text-[var(--color-slate-on-dark)]'
              : 'border-[var(--color-rule-light)] text-[var(--color-slate-muted)]'
          }`}
        >
          {product.name} · Product interface
        </figcaption>
      )}
    </figure>
  );
}
