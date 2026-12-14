import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AdminNavigation } from './AdminNavigation';
import { ADMIN_NAVIGATION_GROUPS } from '../../data/adminNavigation';

const ADMIN_ITEMS = ADMIN_NAVIGATION_GROUPS.flatMap((group) => group.items);

export function AdminHeader() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { pathname } = useLocation();
  const currentPage = ADMIN_ITEMS.find((item) => item.to === pathname);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--color-rule-light)] bg-white/95 backdrop-blur">
        <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((isOpen) => !isOpen)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-rule-light)] text-[var(--color-charcoal)] transition-colors hover:bg-[var(--color-paper)] focus-visible:outline lg:hidden"
              aria-label={mobileNavOpen ? 'Close admin navigation' : 'Open admin navigation'}
              aria-expanded={mobileNavOpen}
              aria-controls="admin-mobile-navigation"
            >
              {mobileNavOpen ? (
                <X size={18} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-[var(--color-charcoal)]">
                {currentPage?.label ?? 'Admin workspace'}
              </p>
              <p className="mt-0.5 hidden text-[12px] text-[var(--color-slate-muted)] sm:block">
                YUVORA TECH · Content management
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-[var(--color-rule-light)] bg-[var(--color-paper)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-slate-muted)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" aria-hidden="true" />
              Preview mode
            </span>
            <Link
              to="/"
              className="group inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-[var(--color-rule-light)] px-3 text-[13px] font-medium text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-brand-strong)] hover:text-[var(--color-brand-strong)] focus-visible:outline sm:px-4"
            >
              <span className="hidden sm:inline">View website</span>
              <span className="sm:hidden">Website</span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </header>
      <div
        id="admin-mobile-navigation"
        hidden={!mobileNavOpen}
        className="border-b border-[var(--color-rule-light)] bg-white px-4 py-5 shadow-sm lg:hidden sm:px-6"
      >
        <AdminNavigation onNavigate={() => setMobileNavOpen(false)} />
      </div>
    </>
  );
}
