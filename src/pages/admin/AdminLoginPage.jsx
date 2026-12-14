import { ArrowLeft, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper)] px-4 py-10 sm:px-6">
      <section className="w-full max-w-[440px] rounded-[6px] border border-[var(--color-rule-light)] bg-white p-6 shadow-[0_12px_40px_rgba(23,25,29,0.06)] sm:p-9">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--color-slate-muted)] transition-colors hover:text-[var(--color-brand-strong)] focus-visible:outline"
        >
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          Admin preview
        </Link>

        <div className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-[5px] bg-[var(--color-paper-muted)] text-[var(--color-brand-strong)]">
          <LockKeyhole size={21} strokeWidth={1.7} aria-hidden="true" />
        </div>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-brand-strong)]">
          YUVORA TECH · Admin
        </p>
        <h1 className="mt-2 font-[var(--font-display)] text-[28px] font-semibold tracking-[-0.025em] text-[var(--color-charcoal)]">
          Sign-in is coming soon
        </h1>
        <p className="mt-3 text-[14px] leading-6 text-[var(--color-slate-muted)]">
          Authentication is not enabled in this phase. The admin workspace is currently a UI preview and does not protect access to its pages.
        </p>

        <div className="mt-6 rounded-[4px] border border-[var(--color-rule-light)] bg-[var(--color-paper)] p-4">
          <p className="text-[12px] font-semibold text-[var(--color-charcoal)]">
            No account or password is needed
          </p>
          <p className="mt-1.5 text-[12px] leading-5 text-[var(--color-slate-muted)]">
            Sign-in, roles, and permissions will be added before this dashboard is used with real content.
          </p>
        </div>

        <Link
          to="/admin"
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-[4px] bg-[var(--color-charcoal)] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[var(--color-brand-strong)] focus-visible:outline"
        >
          Continue to preview
        </Link>
        <p className="mt-4 text-center text-[11px] text-[var(--color-slate-muted)]">
          Preview only · No live CMS data
        </p>
      </section>
    </main>
  );
}
