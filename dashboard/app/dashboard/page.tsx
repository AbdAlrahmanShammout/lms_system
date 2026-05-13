'use client';

import { DashboardShell } from '@/components/dashboard-shell';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/components/auth-provider';

const adminCards = [
  'Metadata management',
  'Exam builder',
  'Question bank',
  'Scheduling',
  'Grading and corrections',
] as const;

const studentCards = ['My assignments', 'Take exam', 'Answer uploads', 'Results'] as const;

const adminAvailable = new Set<string>([
  'Metadata management',
  'Exam builder',
  'Question bank',
  'Scheduling',
  'Grading and corrections',
]);

const studentAvailable = new Set<string>(['My assignments', 'Results']);

const studentSoon = new Set<string>(['Take exam', 'Answer uploads']);
export default function DashboardPage() {
  const { user } = useAuth();
  const cards = user?.role === 'super_admin' ? adminCards : studentCards;

  return (
    <ProtectedRoute>
      <DashboardShell>
        <main className="content-panel">
          <section className="hero-panel">
            <p className="eyebrow">Dashboard</p>
            <h2>Welcome back, {user?.name}</h2>
            <p className="muted-text">
              Admin tools cover metadata through scheduling; students launch exams from My Exams and review
              results when grading is calculated.
            </p>
          </section>
          <section className="card-grid">
            {cards.map((card) => (
              <article className="feature-card" key={card}>
                <h3>{card}</h3>
                <p>
                  {user?.role === 'super_admin'
                    ? adminAvailable.has(card)
                      ? 'Available from the sidebar.'
                      : 'Coming in a later phase.'
                    : studentAvailable.has(card)
                      ? 'Available from the sidebar.'
                      : studentSoon.has(card)
                        ? 'Covered via My Exams and the assignment session (answer upload & submit).'
                        : 'Coming in a later phase.'}
                </p>
              </article>
            ))}
          </section>
        </main>
      </DashboardShell>
    </ProtectedRoute>
  );
}
