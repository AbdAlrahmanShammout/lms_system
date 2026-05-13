'use client';

import { AdminOnlyRoute } from '@/components/admin-only-route';
import { AdminResourceManager } from '@/components/admin-resource-manager';
import { DashboardShell } from '@/components/dashboard-shell';
import { schedulingResources } from '@/lib/scheduling-config';

export default function SchedulingPage() {
  return (
    <AdminOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          <section className="hero-panel">
            <p className="eyebrow">Scheduling</p>
            <h2>Exam events and session links</h2>
            <p className="muted-text">
              Create exam windows (with an exam instance), optionally create live sessions, then link
              sessions to events. Students only see events whose start/end window includes the current
              time and that have an exam instance.
            </p>
          </section>
          <AdminResourceManager eyebrow="Scheduling" resources={schedulingResources} />
        </main>
      </DashboardShell>
    </AdminOnlyRoute>
  );
}
