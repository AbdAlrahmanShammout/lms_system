'use client';

import { AdminOnlyRoute } from '@/components/admin-only-route';
import { DashboardShell } from '@/components/dashboard-shell';
import { MetadataManager } from '@/components/metadata-manager';

export default function MetadataPage() {
  return (
    <AdminOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          <MetadataManager />
        </main>
      </DashboardShell>
    </AdminOnlyRoute>
  );
}
