import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminPageContainer } from '../../components/admin/AdminPageContainer';

export function AdminNotFoundPage() {
  return (
    <AdminPageContainer
      eyebrow="Admin workspace"
      title="This admin page isn’t here."
      description="The address may be outdated, or the section may not exist yet."
    >
      <div className="rounded-[4px] border border-[var(--color-rule-light)] bg-white p-5 sm:p-7">
        <p className="text-[13px] leading-6 text-[var(--color-slate-muted)]">
          You’re still inside the YUVORA TECH admin preview. Choose a section from the sidebar or return to the overview.
        </p>
        <Link
          to="/admin"
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-[4px] bg-[var(--color-charcoal)] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[var(--color-brand-strong)] focus-visible:outline"
        >
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          Back to overview
        </Link>
      </div>
    </AdminPageContainer>
  );
}
