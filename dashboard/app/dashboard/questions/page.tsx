'use client';

import { AdminOnlyRoute } from '@/components/admin-only-route';
import { DashboardShell } from '@/components/dashboard-shell';
import { FileResourceManager } from '@/components/file-resource-manager';
import { QuestionBankManager } from '@/components/question-bank-manager';
import { fileResources } from '@/lib/question-bank-config';

export default function QuestionsPage() {
  return (
    <AdminOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          <QuestionBankManager />
          <section className="hero-panel">
            <p className="eyebrow">Asset management</p>
            <h2>Exam and question files</h2>
            <p className="muted-text">
              Upload supporting files after creating the parent exam or question record.
            </p>
          </section>
          <FileResourceManager resources={fileResources} />
        </main>
      </DashboardShell>
    </AdminOnlyRoute>
  );
}
