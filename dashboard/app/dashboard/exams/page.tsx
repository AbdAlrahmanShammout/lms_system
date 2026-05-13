'use client';

import { AdminOnlyRoute } from '@/components/admin-only-route';
import { AdminResourceManager } from '@/components/admin-resource-manager';
import { DashboardShell } from '@/components/dashboard-shell';
import { ExamPaperPreview } from '@/components/exam-paper-preview';
import { examBuilderResources } from '@/lib/exam-builder-config';

export default function ExamsPage() {
  return (
    <AdminOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          <AdminResourceManager eyebrow="Exam builder" resources={examBuilderResources} />
          <ExamPaperPreview />
        </main>
      </DashboardShell>
    </AdminOnlyRoute>
  );
}
