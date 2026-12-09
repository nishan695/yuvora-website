import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--color-charcoal)] text-[var(--color-paper)] hover:bg-[var(--color-cobalt)] border border-transparent',
  'primary-dark':
    'bg-[var(--color-paper)] text-[var(--color-charcoal)] hover:bg-[var(--color-cobalt-bright)] hover:text-[var(--color-charcoal)] border border-transparent',
  accent:
    'bg-[var(--color-cobalt)] text-[var(--color-paper)] hover:bg-[var(--color-cobalt-hover)] border border-transparent',
  outline:
    'bg-transparent text-[var(--color-charcoal)] border border-[var(--color-rule-strong)] hover:border-[var(--color-charcoal)] hover:bg-[var(--color-paper-muted)]',
  'outline-dark':
    'bg-transparent text-[var(--color-paper)] border border-[var(--color-rule-dark)] hover:border-[var(--color-paper)] hover:bg-white/5',
  editorial:
    'bg-transparent px-0 py-1 text-[var(--color-charcoal)] border-b border-[var(--color-charcoal)] hover:text-[var(--color-cobalt)] hover:border-[var(--color-cobalt)]',
  'editorial-dark':
    'bg-transparent px-0 py-1 text-[var(--color-paper)] border-b border-[var(--color-rule-dark)] hover:text-[var(--color-cobalt-bright)] hover:border-[var(--color-cobalt-bright)]',
};

/**
 * Architectural action control supporting internal links, anchors, and buttons.
 */
export function Button({
  children,
  to,
  href,
  variant = 'primary',
  icon = true,
  className = '',
  ...props
}) {
  const isEditorial = variant === 'editorial' || variant === 'editorial-dark';
  const baseClasses = `group inline-flex items-center justify-center gap-2.5 font-sans text-[13px] font-semibold tracking-[0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cobalt)] ${
    isEditorial ? '' : 'px-5 py-3 rounded-[2px]'
  } ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={14}
          strokeWidth={1.75}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={baseClasses} {...props}>
      {content}
    </button>
  );
}
