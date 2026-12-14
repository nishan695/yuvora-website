import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { AdminNavigation } from './AdminNavigation';

export function AdminSidebar({ mobile = false, onClose }) {
  return (
    <aside
      className={`flex h-full flex-col border-r border-[var(--color-rule-light)] bg-white ${
        mobile ? 'w-full' : 'sticky top-0 hidden h-screen w-[264px] shrink-0 lg:flex'
      }`}
      aria-label="Admin sidebar"
    >
      <div className="flex min-h-[76px] items-center justify-between border-b border-[var(--color-rule-light)] px-5">
        <Link
          to="/admin"
          onClick={onClose}
          className="inline-flex items-center gap-3 rounded-sm focus-visible:outline"
          aria-label="YUVORA TECH admin overview"
        >
          <img
            src={`${import.meta.env.BASE_URL}favicon.png`}
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-[4px]"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-[var(--font-display)] text-[14px] font-bold tracking-[0.04em] text-[var(--color-charcoal)]">
              YUVORA TECH
            </span>
            <span className="mt-1 text-[11px] text-[var(--color-slate-muted)]">
              Admin workspace
            </span>
          </span>
        </Link>
        {mobile && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[var(--color-slate-muted)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-charcoal)] focus-visible:outline"
            aria-label="Close admin navigation"
          >
            <X size={19} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6">
        <AdminNavigation onNavigate={onClose} />
      </div>

      <div className="border-t border-[var(--color-rule-light)] p-4">
        <Link
          to="/"
          onClick={onClose}
          className="group flex min-h-10 items-center justify-between rounded-[4px] px-3 text-[13px] font-medium text-[var(--color-slate-muted)] transition-colors hover:bg-[var(--color-paper)] hover:text-[var(--color-charcoal)]"
        >
          <span>View public website</span>
          <ArrowUpRight
            size={15}
            strokeWidth={1.8}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
}
