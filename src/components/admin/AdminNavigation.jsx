import { NavLink } from 'react-router-dom';
import { ADMIN_NAVIGATION_GROUPS } from '../../data/adminNavigation';

export function AdminNavigation({ onNavigate }) {
  return (
    <nav aria-label="Admin navigation" className="space-y-7">
      {ADMIN_NAVIGATION_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-slate-muted)]">
            {group.label}
          </p>
          <ul className="mt-2 space-y-1">
            {group.items.map(({ label, to, Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/admin'}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `group flex min-h-10 items-center gap-3 rounded-[4px] px-3 py-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--color-paper-muted)] text-[var(--color-brand-strong)]'
                        : 'text-[var(--color-charcoal)] hover:bg-[var(--color-paper)] hover:text-[var(--color-brand-strong)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={17}
                        strokeWidth={1.8}
                        className={
                          isActive
                            ? 'text-[var(--color-brand-strong)]'
                            : 'text-[var(--color-slate-muted)] transition-colors group-hover:text-[var(--color-brand-strong)]'
                        }
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                      {isActive && (
                        <span
                          className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
