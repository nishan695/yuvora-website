import {
  BriefcaseBusiness,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Newspaper,
  PanelsTopLeft,
  Settings2,
  Star,
  UsersRound,
} from 'lucide-react';

export const ADMIN_NAVIGATION_GROUPS = [
  {
    label: 'Workspace',
    items: [{ label: 'Overview', to: '/admin', Icon: LayoutDashboard }],
  },
  {
    label: 'Website content',
    items: [
      { label: 'Website', to: '/admin/website', Icon: PanelsTopLeft },
      { label: 'Services', to: '/admin/services', Icon: BriefcaseBusiness },
      { label: 'Projects', to: '/admin/projects', Icon: FolderKanban },
      { label: 'Team', to: '/admin/team', Icon: UsersRound },
      { label: 'Blog', to: '/admin/blog', Icon: Newspaper },
      { label: 'Testimonials', to: '/admin/testimonials', Icon: Star },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Inquiries', to: '/admin/inquiries', Icon: Inbox },
      { label: 'Settings', to: '/admin/settings', Icon: Settings2 },
    ],
  },
];
