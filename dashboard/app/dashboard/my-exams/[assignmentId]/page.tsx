'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { DashboardShell } from '@/components/dashboard-shell';
import { ExamTakingView } from '@/components/exam-taking-view';
import { StudentOnlyRoute } from '@/components/student-only-route';

export default function MyExamSessionPage() {
  const routeParams = useParams();
  const assignmentIdRaw = routeParams?.assignmentId;
  const assignmentId =
    typeof assignmentIdRaw === 'string' ? Number.parseInt(assignmentIdRaw, 10) : Number.NaN;
  const isValidAssignmentId = !Number.isNaN(assignmentId) && assignmentId > 0;

  return (
    <StudentOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          {isValidAssignmentId ? (
            <ExamTakingView assignmentId={assignmentId} />
          ) : (
            <p className="error-text">Invalid assignment.</p>
          )}
          {!isValidAssignmentId ? (
            <Link className="inline-link" href="/dashboard/my-exams">
              ← My exams
            </Link>
          ) : null}
        </main>
      </DashboardShell>
    </StudentOnlyRoute>
  );
}
