import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { GridContainer } from '../components/layout/GridContainer';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { SocialLinks } from '../components/ui/SocialLinks';
import { COMPANY_INFO } from '../data/company';

export function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website inquiry: ${formData.get('scope')}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.get('name')}`,
        `Email: ${formData.get('email')}`,
        `Inquiry: ${formData.get('scope')}`,
        '',
        String(formData.get('brief')),
      ].join('\n')
    );

    window.location.href = `mailto:${COMPANY_INFO.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero
        kicker={`Contact · ${COMPANY_INFO.location}`}
        titleLines={['Tell us what your', 'business needs.']}
        summary="Share the business or technology challenge you are working through. We will start with the problem, not an assumed solution."
      />

      <section className="bg-white">
        <GridContainer className="py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="space-y-8 lg:col-span-4 lg:border-r lg:border-[var(--color-rule-light)] lg:pr-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.contactEmail}`}
                  className="mt-2 inline-flex items-center gap-2 break-all text-[16px] font-semibold text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                >
                  <Mail size={16} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                  <span>{COMPANY_INFO.contactEmail}</span>
                </a>
              </div>

              <div className="border-t border-[var(--color-rule-light)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                  Phone
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mt-2 inline-flex items-center gap-2 font-mono text-[15px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                >
                  <Phone size={15} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>

              <div className="border-t border-[var(--color-rule-light)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                  WhatsApp
                </p>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center gap-2.5 border border-[var(--color-brand-strong)] bg-[var(--color-brand-strong)] px-4 py-2.5 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)] rounded-[2px]"
                >
                  <MessageCircle size={15} strokeWidth={1.75} />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              <div className="border-t border-[var(--color-rule-light)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                  Location
                </p>
                <p className="mt-2 text-[15px] font-medium text-[var(--color-charcoal)]">
                  {COMPANY_INFO.location}
                </p>
                <p className="mt-1 text-[14px] text-[var(--color-slate-muted)]">
                  {COMPANY_INFO.timezone}
                </p>
              </div>

              <div className="border-t border-[var(--color-rule-light)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
                  Social Channels
                </p>
                <SocialLinks showLabels className="mt-3" />
              </div>

              <div className="border-t border-[var(--color-rule-light)] pt-6">
                <p className="text-[14px] leading-[1.7] text-[var(--color-slate-muted)]">
                  Submitting the form opens your email app pre-filled with these details so you can
                  review and send your message directly.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[var(--color-charcoal)]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Full name"
                      className="mt-2 w-full border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[15px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[var(--color-charcoal)]"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[15px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-[13px] font-medium text-[var(--color-charcoal)]"
                  >
                    What is your inquiry about?
                  </label>
                  <select
                    id="contact-scope"
                    name="scope"
                    className="mt-2 w-full border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[15px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                  >
                    <option value="Software development">Software development</option>
                    <option value="IT solutions">IT solutions</option>
                    <option value="YUVORA POS">YUVORA POS</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-[13px] font-medium text-[var(--color-charcoal)]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={6}
                    required
                    placeholder="Describe the business need or technology challenge."
                    className="mt-2 w-full border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[15px] leading-[1.6] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                  />
                </div>

                <Button type="submit" variant="primary">
                  Open in your email app
                </Button>
              </form>
            </div>
          </div>
        </GridContainer>
      </section>
    </>
  );
}
