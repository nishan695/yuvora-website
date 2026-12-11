import { Link } from 'react-router-dom';
import { GridContainer } from './GridContainer';
import { COMPANY_INFO, NAVIGATION_LINKS } from '../../data/company';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-rule-dark)] bg-[var(--color-charcoal)] text-[var(--color-paper)]">
      <GridContainer className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="w-fit max-w-full bg-[var(--color-paper)] p-1.5">
              <img
                src={`${import.meta.env.BASE_URL}yuvora-logo.png`}
                alt="YUVORA TECH — Where Ideas Become Innovation"
                className="block h-auto w-[300px] max-w-full object-contain"
              />
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[var(--color-slate-on-dark)]">
              {COMPANY_INFO.summary}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-brand)]">
              {COMPANY_INFO.origin} · {COMPANY_INFO.timezone}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-slate-on-dark)]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAVIGATION_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[14px] text-[var(--color-paper)]/85 transition-colors hover:text-[var(--color-brand)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-slate-on-dark)]">
                Company
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--color-paper)]/85">
                <li>
                  <Link to="/company" className="hover:text-[var(--color-brand)]">
                    About Yuvora Tech
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-slate-on-dark)]">
                Direct Contact
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-[12px] text-[var(--color-paper)]/85">
                <li>
                  <Link to="/contact" className="hover:text-[var(--color-brand)]">
                    {COMPANY_INFO.contactEmail}
                  </Link>
                </li>
                <li className="text-[var(--color-slate-on-dark)]">{COMPANY_INFO.origin}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-rule-dark)] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-on-dark)]">
            &copy; {year} {COMPANY_INFO.legalName}
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-slate-on-dark)]">
            Software products and IT solutions · Nepal
          </p>
        </div>
      </GridContainer>
    </footer>
  );
}
