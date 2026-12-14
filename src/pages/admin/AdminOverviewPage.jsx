import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  Inbox,
  PanelsTopLeft,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminPageContainer } from '../../components/admin/AdminPageContainer';

const SAMPLE_STATISTICS = [
  { label: 'Published pages', value: '06', note: 'Illustrative sample', Icon: PanelsTopLeft },
  { label: 'Open inquiries', value: '08', note: 'Illustrative sample', Icon: Inbox },
  { label: 'Draft articles', value: '03', note: 'Illustrative sample', Icon: FileText },
  { label: 'Active services', value: '04', note: 'Illustrative sample', Icon: BriefcaseBusiness },
];

const SAMPLE_ACTIVITY = [
  { title: 'Homepage introduction updated', section: 'Website content', time: 'Today · 10:24 AM' },
  { title: 'New project draft created', section: 'Projects', time: 'Yesterday · 3:10 PM' },
  { title: 'Inquiry marked for follow-up', section: 'Inquiries', time: 'Yesterday · 11:42 AM' },
];

const QUICK_ACTIONS = [
  { label: 'Edit website content', description: 'Homepage and About page', to: '/admin/website' },
  { label: 'Review inquiries', description: 'Customer messages and follow-ups', to: '/admin/inquiries' },
  { label: 'Manage services', description: 'Your public service listings', to: '/admin/services' },
  { label: 'Update team profiles', description: 'People and company roles', to: '/admin/team' },
];

export function AdminOverviewPage() {
  return (
    <AdminPageContainer
      eyebrow="Workspace overview"
      title="Good to see you."
      description="A clear starting point for managing YUVORA TECH’s website content."
    >
      <div
        role="status"
        className="mb-7 flex items-start gap-3 rounded-[4px] border border-[var(--color-brand)]/25 bg-[var(--color-paper-muted)]/70 p-4 sm:items-center"
      >
        <Sparkles
          size={18}
          strokeWidth={1.8}
          className="mt-0.5 shrink-0 text-[var(--color-brand-strong)] sm:mt-0"
          aria-hidden="true"
        />
        <p className="text-[13px] leading-5 text-[var(--color-charcoal)]">
          <span className="font-semibold">Preview mode.</span> This dashboard uses illustrative sample data only. It is not connected to a CMS, analytics service, or customer inquiry database.
        </p>
      </div>

      <section aria-labelledby="sample-statistics-title">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="sample-statistics-title"
            className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-charcoal)]"
          >
            Workspace snapshot
          </h2>
          <span className="rounded-full border border-[var(--color-rule-light)] bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--color-slate-muted)]">
            Sample data
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {SAMPLE_STATISTICS.map(({ label, value, note, Icon }) => (
            <article
              key={label}
              className="rounded-[4px] border border-[var(--color-rule-light)] bg-white p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-medium text-[var(--color-slate-muted)]">
                  {label}
                </p>
                <Icon
                  size={17}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--color-brand-strong)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 font-[var(--font-display)] text-[30px] font-semibold leading-none tracking-[-0.03em] text-[var(--color-charcoal)]">
                {value}
              </p>
              <p className="mt-2 text-[11px] text-[var(--color-slate-muted)]">{note}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-5">
        <section
          aria-labelledby="recent-activity-title"
          className="overflow-hidden rounded-[4px] border border-[var(--color-rule-light)] bg-white xl:col-span-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule-light)] px-4 py-4 sm:px-5">
            <div>
              <h2
                id="recent-activity-title"
                className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-charcoal)]"
              >
                Recent activity
              </h2>
              <p className="mt-1 text-[12px] text-[var(--color-slate-muted)]">
                Illustrative examples · not live activity
              </p>
            </div>
            <span className="rounded-full bg-[var(--color-paper)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--color-slate-muted)]">
              Sample
            </span>
          </div>
          <ul className="divide-y divide-[var(--color-rule-light)]">
            {SAMPLE_ACTIVITY.map((activity) => (
              <li
                key={activity.title}
                className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
              >
                <div>
                  <p className="text-[13px] font-medium text-[var(--color-charcoal)]">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-slate-muted)]">
                    {activity.section}
                  </p>
                </div>
                <time className="shrink-0 text-[11px] text-[var(--color-slate-muted)]">
                  {activity.time}
                </time>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="quick-actions-title"
          className="rounded-[4px] border border-[var(--color-rule-light)] bg-white p-4 sm:p-5 xl:col-span-2"
        >
          <h2
            id="quick-actions-title"
            className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-charcoal)]"
          >
            Quick actions
          </h2>
          <p className="mt-1 text-[12px] text-[var(--color-slate-muted)]">
            Explore the CMS section previews.
          </p>
          <ul className="mt-4 divide-y divide-[var(--color-rule-light)]">
            {QUICK_ACTIONS.map((action) => (
              <li key={action.to}>
                <Link
                  to={action.to}
                  className="group flex min-h-[64px] items-center justify-between gap-3 py-3 focus-visible:outline"
                >
                  <span>
                    <span className="block text-[13px] font-medium text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-brand-strong)]">
                      {action.label}
                    </span>
                    <span className="mt-1 block text-[11px] text-[var(--color-slate-muted)]">
                      {action.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    className="shrink-0 text-[var(--color-slate-muted)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-brand-strong)]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AdminPageContainer>
  );
}
