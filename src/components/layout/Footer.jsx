import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { GridContainer } from './GridContainer';
import { SocialLinks } from '../ui/SocialLinks';
import { COMPANY_INFO, NAVIGATION_LINKS } from '../../data/company';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-rule-dark)] bg-[var(--color-charcoal)] text-[var(--color-paper)]">
      <GridContainer className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="w-fit max-w-full bg-[var(--color-paper)] p-1.5">
              <img
                src={`${import.meta.env.BASE_URL}yuvora-logo.png`}
                alt="YUVORA TECH — Where Ideas Become Innovation"
                className="block h-auto w-[210px] max-w-full object-contain sm:w-[240px]"
              />
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[var(--color-slate-on-dark)]">
              {COMPANY_INFO.summary}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-brand)]">
              {COMPANY_INFO.location} · {COMPANY_INFO.timezone}
            </p>
            <div className="mt-5">
              <SocialLinks theme="dark" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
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
                    About {COMPANY_INFO.name}
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-[var(--color-brand)]">
                    YUVORA POS
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[var(--color-brand)]">
                    IT Solutions
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-slate-on-dark)]">
                Direct Contact
              </p>
              <ul className="mt-4 space-y-3 font-mono text-[12px] text-[var(--color-paper)]/85">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.contactEmail}`}
                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-[var(--color-brand)]"
                  >
                    <Mail size={13} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand)]" />
                    <span>{COMPANY_INFO.contactEmail}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-brand)]"
                  >
                    <Phone size={13} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand)]" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-brand)]"
                  >
                    <MessageCircle
                      size={13}
                      strokeWidth={1.75}
                      className="shrink-0 text-[var(--color-brand)]"
                    />
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li className="pt-1 text-[var(--color-slate-on-dark)]">{COMPANY_INFO.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-rule-dark)] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-on-dark)]">
            &copy; {year} {COMPANY_INFO.name}
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-slate-on-dark)]">
            Software products and IT solutions · {COMPANY_INFO.location}
          </p>
        </div>
      </GridContainer>
    </footer>
  );
}
