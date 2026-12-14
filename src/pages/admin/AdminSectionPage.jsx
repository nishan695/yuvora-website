import { ArrowUpRight, CircleDashed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminPageContainer } from '../../components/admin/AdminPageContainer';

const SECTION_DETAILS = {
  website: {
    eyebrow: 'Content management',
    title: 'Website',
    description: 'Shape the public-facing story and key sections across the YUVORA TECH website.',
    workspaceTitle: 'Website content workspace',
    workspaceDescription: 'Homepage and About Us content will be managed here when the CMS is connected.',
    capabilities: ['Homepage sections', 'About Us content', 'Page metadata and publishing'],
  },
  services: {
    eyebrow: 'Content management',
    title: 'Services',
    description: 'Review and organize the services presented to prospective clients.',
    workspaceTitle: 'Services workspace',
    workspaceDescription: 'Service descriptions, ordering, and publication controls will appear here.',
    capabilities: ['Service descriptions', 'Display order', 'Published and draft states'],
  },
  projects: {
    eyebrow: 'Content management',
    title: 'Projects',
    description: 'Prepare portfolio stories and project details for the public website.',
    workspaceTitle: 'Projects workspace',
    workspaceDescription: 'Project details and portfolio publishing will be available in a later phase.',
    capabilities: ['Project summaries', 'Images and case studies', 'Publication controls'],
  },
  team: {
    eyebrow: 'Content management',
    title: 'Team',
    description: 'Keep team profiles, roles, and presentation details organized.',
    workspaceTitle: 'Team workspace',
    workspaceDescription: 'Team profiles are currently maintained in the website source code.',
    capabilities: ['Profile details', 'Portraits and alt text', 'Display order'],
  },
  blog: {
    eyebrow: 'Content management',
    title: 'Blog',
    description: 'Plan and prepare articles for publication on the company website.',
    workspaceTitle: 'Articles workspace',
    workspaceDescription: 'Article editing, drafts, and publishing are not connected in this preview.',
    capabilities: ['Article drafts', 'Categories and cover images', 'Publish scheduling'],
  },
  inquiries: {
    eyebrow: 'Client operations',
    title: 'Inquiries',
    description: 'A future inbox for customer messages submitted through the website.',
    workspaceTitle: 'Inquiry inbox',
    workspaceDescription: 'The current public contact form opens an email application and does not store submissions here.',
    capabilities: ['Inquiry status and ownership', 'Follow-up notes', 'Search and filtering'],
  },
  testimonials: {
    eyebrow: 'Content management',
    title: 'Testimonials',
    description: 'Curate approved customer feedback before it appears on the public website.',
    workspaceTitle: 'Testimonials workspace',
    workspaceDescription: 'No testimonial records or publishing controls are connected in this phase.',
    capabilities: ['Quote and attribution', 'Approval status', 'Display order'],
  },
  settings: {
    eyebrow: 'Workspace',
    title: 'Settings',
    description: 'Company information and workspace preferences for the future CMS.',
    workspaceTitle: 'Company settings',
    workspaceDescription: 'Contact details and company information remain in the website source for now.',
    capabilities: ['Company details', 'Social links', 'Workspace access settings'],
  },
};

export function AdminSectionPage({ section }) {
  const details = SECTION_DETAILS[section];

  if (!details) {
    return null;
  }

  return (
    <AdminPageContainer
      eyebrow={details.eyebrow}
      title={details.title}
      description={details.description}
      actions={
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule-light)] bg-white px-3 py-1.5 text-[11px] font-medium text-[var(--color-slate-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" aria-hidden="true" />
          Phase 1 preview
        </span>
      }
    >
      <section className="rounded-[4px] border border-[var(--color-rule-light)] bg-white">
        <div className="flex flex-col gap-4 border-b border-[var(--color-rule-light)] px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:py-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[var(--color-paper-muted)] text-[var(--color-brand-strong)]">
              <CircleDashed size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-[var(--font-display)] text-[17px] font-semibold text-[var(--color-charcoal)]">
                {details.workspaceTitle}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-5 text-[var(--color-slate-muted)]">
                {details.workspaceDescription}
              </p>
            </div>
          </div>
          <span className="w-fit rounded-full bg-[var(--color-paper)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--color-slate-muted)]">
            Not connected
          </span>
        </div>

        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-slate-muted)]">
            Planned in this section
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {details.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex min-h-12 items-center gap-3 rounded-[4px] border border-[var(--color-rule-light)] bg-[var(--color-paper)]/55 px-3 py-2.5 text-[13px] text-[var(--color-charcoal)]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]" aria-hidden="true" />
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-dashed border-[var(--color-rule-strong)] px-4 py-4 sm:px-5">
        <p className="text-[12px] leading-5 text-[var(--color-slate-muted)]">
          This preview does not edit or publish website content.
        </p>
        <Link
          to="/admin"
          className="inline-flex min-h-9 items-center gap-2 rounded-[4px] px-2 text-[13px] font-medium text-[var(--color-brand-strong)] transition-colors hover:bg-[var(--color-paper-muted)] focus-visible:outline"
        >
          Back to overview
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </AdminPageContainer>
  );
}
