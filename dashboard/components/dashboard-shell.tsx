'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { useAuth } from '@/components/auth-provider';

type NavigationItem = {
  label: string;
  href: string;
  roles: Array<'super_admin' | 'student'>;
};

const navigationItems: NavigationItem[] = [
  { label: 'Overview', href: '/dashboard', roles: ['super_admin', 'student'] },
  { label: 'Metadata', href: '/dashboard/metadata', roles: ['super_admin'] },
  { label: 'Exam Builder', href: '/dashboard/exams', roles: ['super_admin'] },
  { label: 'Question Bank', href: '/dashboard/questions', roles: ['super_admin'] },
  { label: 'Scheduling', href: '/dashboard/scheduling', roles: ['super_admin'] },
  { label: 'My Exams', href: '/dashboard/my-exams', roles: ['student'] },
  { label: 'Results', href: '/dashboard/results', roles: ['super_admin', 'student'] },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const { logout, user } = useAuth();
  const pathname = usePathname();
  const visibleNavigationItems = navigationItems.filter((item) =>
    user ? item.roles.includes(user.role) : false,
  );

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">LMS System</p>
          <h1>Dashboard</h1>
        </div>
        <nav className="nav-list">
          {visibleNavigationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={isActive ? 'active' : undefined}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="dashboard-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Signed in as</p>
            <strong>{user?.name}</strong>
            <span className="role-pill">{user?.role}</span>
          </div>
          <button className="secondary-button" onClick={logout} type="button">
            Logout
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}
