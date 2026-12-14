export function AdminPageContainer({
  eyebrow,
  title,
  description,
  actions,
  children,
}) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-11">
      <div className="mb-8 flex flex-col gap-5 border-b border-[var(--color-rule-light)] pb-7 sm:mb-9 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-brand-strong)]">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-[var(--font-display)] text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-charcoal)] sm:text-[32px]">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-[14px] leading-6 text-[var(--color-slate-muted)] sm:text-[15px]">
              {description}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
        )}
      </div>
      {children}
    </div>
  );
}
