import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';

export function AdminLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-[var(--color-paper)] text-[var(--color-charcoal)]">
      <AdminSidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <AdminHeader key={pathname} />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-[var(--color-rule-light)] bg-white px-4 py-4 text-[12px] text-[var(--color-slate-muted)] sm:px-6 lg:px-8">
          YUVORA TECH · Admin preview
        </footer>
      </div>
    </div>
  );
}
