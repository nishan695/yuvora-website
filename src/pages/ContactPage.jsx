import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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

    window.location.href = `mailto:${COMPANY_INFO.infoEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero
        kicker="Contact"
        titleLines={['Tell us what your', 'business needs.']}
        summary="Share the business or technology challenge you are working through. We will start with the problem, not an assumed solution."
      />

      <section className="bg-white">
        <GridContainer className="section-y-compact">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-12">
            <aside className="space-y-6">
              <div>
                <p className="type-eyebrow text-[var(--color-brand-strong)]">
                  Direct channels
                </p>
                <h2 className="type-h3 mt-2 text-[var(--color-charcoal)]">
                  Reach YUVORA TECH
                </h2>
                <p className="type-supporting mt-2 text-[var(--color-slate-muted)]">
                  Connect directly via email, phone, or WhatsApp, or send your inquiry details using
                  the form.
                </p>
              </div>

              <div className="divide-y divide-[var(--color-rule-light)] border-y border-[var(--color-rule-light)]">
                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    General inquiries
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.infoEmail}`}
                    className="mt-2 inline-flex items-center gap-3 break-all text-[16px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                  >
                    <Mail size={16} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                    <span>{COMPANY_INFO.infoEmail}</span>
                  </a>
                </div>

                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    Business &amp; partnerships
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.businessEmail}`}
                    className="mt-2 inline-flex items-center gap-3 break-all text-[16px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                  >
                    <Mail size={16} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                    <span>{COMPANY_INFO.businessEmail}</span>
                  </a>
                </div>

                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    Customer support
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.supportEmail}`}
                    className="mt-2 inline-flex items-center gap-3 break-all text-[16px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                  >
                    <Mail size={16} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                    <span>{COMPANY_INFO.supportEmail}</span>
                  </a>
                </div>

                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    Phone
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-2 inline-flex items-center gap-3 text-[16px] font-medium text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-brand-strong)]"
                  >
                    <Phone size={15} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                </div>

                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    Location
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[16px] font-medium text-[var(--color-charcoal)]">
                    <MapPin size={15} strokeWidth={1.75} className="shrink-0 text-[var(--color-brand-strong)]" />
                    <span>{COMPANY_INFO.location}</span>
                  </div>
                  <p className="type-supporting mt-1 pl-6 text-[var(--color-slate-muted)]">
                    {COMPANY_INFO.timezone}
                  </p>
                </div>

                <div className="py-4">
                  <p className="text-[13px] font-medium text-[var(--color-slate-muted)]">
                    WhatsApp
                  </p>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex items-center gap-2 rounded-[2px] border border-[var(--color-brand-strong)] bg-[var(--color-brand-strong)] px-4 py-3 font-sans text-[14px] font-medium text-white transition-colors hover:bg-[var(--color-brand-hover)]"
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

                <div className="py-4">
                  <p className="text-[14px] font-medium text-[var(--color-slate-muted)]">
                    Social channels
                  </p>
                  <SocialLinks showLabels className="mt-3" />
                </div>
              </div>
            </aside>

            <div className="border border-[var(--color-rule-light)] bg-[var(--color-paper)]/55 p-6 sm:p-8">
              <h2 className="type-h3 text-[var(--color-charcoal)]">
                Send an inquiry
              </h2>
              <p className="type-supporting mt-2 text-[var(--color-slate-muted)]">
                Submitting opens your email app pre-filled with your message details so you can
                review and send directly.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[14px] font-medium text-[var(--color-charcoal)]"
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
                      className="mt-2 w-full rounded-[2px] border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[16px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[14px] font-medium text-[var(--color-charcoal)]"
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
                      className="mt-2 w-full rounded-[2px] border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[16px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-[14px] font-medium text-[var(--color-charcoal)]"
                  >
                    What is your inquiry about?
                  </label>
                  <select
                    id="contact-scope"
                    name="scope"
                    className="mt-2 w-full rounded-[2px] border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[16px] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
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
                    className="block text-[14px] font-medium text-[var(--color-charcoal)]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={5}
                    required
                    placeholder="Describe the business need or technology challenge."
                    className="mt-2 w-full rounded-[2px] border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[16px] leading-[1.6] text-[var(--color-charcoal)] outline-none transition-colors focus:border-[var(--color-brand)]"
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
