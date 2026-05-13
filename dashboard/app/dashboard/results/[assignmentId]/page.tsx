import { DashboardShell } from '@/components/dashboard-shell';
import { ProtectedRoute } from '@/components/protected-route';
import { ResultDetailView } from '@/components/result-detail-view';

type ResultDetailPageProps = {
  params: Promise<{ assignmentId: string }>;
};

export default async function ResultDetailPage({ params }: ResultDetailPageProps) {
  const { assignmentId: assignmentIdRaw } = await params;
  const assignmentId = Number.parseInt(assignmentIdRaw, 10);
  const isValidAssignmentId = !Number.isNaN(assignmentId) && assignmentId > 0;

  return (
    <ProtectedRoute>
      <DashboardShell>
        <main className="content-panel">
          {isValidAssignmentId ? (
            <ResultDetailView assignmentId={assignmentId} />
          ) : (
            <p className="error-text">Invalid assignment id.</p>
          )}
        </main>
      </DashboardShell>
    </ProtectedRoute>
  );
}
