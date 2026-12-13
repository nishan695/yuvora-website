import { SOCIAL_LINKS } from '../../data/company';

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 3H12C9.79 3 8 4.79 8 7V10H5V14H8V21H12V14H15L16 10H12V7C12 6.45 12.45 6 13 6H15V3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 3V14.5C15 16.99 12.99 19 10.5 19C8.01 19 6 16.99 6 14.5C6 12.01 8.01 10 10.5 10C11.02 10 11.52 10.09 12 10.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 3C15.4 5.7 17.3 7.6 20 8V11C17.9 11 16.2 10.2 15 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 11V17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="8" cy="7.5" r="0.85" fill="currentColor" />
      <path
        d="M12 17V11M12 13.5C12 12.12 13.12 11 14.5 11C15.88 11 17 12.12 17 13.5V17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  { key: 'facebook', label: 'Facebook', href: SOCIAL_LINKS.facebook, Icon: FacebookIcon },
  { key: 'instagram', label: 'Instagram', href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { key: 'tiktok', label: 'TikTok', href: SOCIAL_LINKS.tiktok, Icon: TikTokIcon },
  { key: 'linkedin', label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
].filter((item) => Boolean(item.href));

export function SocialLinks({ theme = 'light', showLabels = false, className = '' }) {
  const isDark = theme === 'dark';

  const baseItemClass = showLabels
    ? `inline-flex items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors rounded-[2px] ${
        isDark
          ? 'border-[var(--color-rule-dark)] text-[var(--color-paper)]/85 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]'
          : 'border-[var(--color-rule-light)] bg-white text-[var(--color-charcoal)] hover:border-[var(--color-brand-strong)] hover:text-[var(--color-brand-strong)]'
      }`
    : `inline-flex h-9 w-9 items-center justify-center border transition-colors rounded-[2px] ${
        isDark
          ? 'border-[var(--color-rule-dark)] text-[var(--color-paper)]/80 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]'
          : 'border-[var(--color-rule-light)] bg-white text-[var(--color-charcoal)] hover:border-[var(--color-brand-strong)] hover:text-[var(--color-brand-strong)]'
      }`;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_ITEMS.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`YUVORA TECH on ${label}`}
          className={baseItemClass}
        >
          <Icon size={15} />
          {showLabels && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
