'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/components/auth-provider';
import { apiClient } from '@/lib/api-client';
import type { AssignmentUserApi } from '@/lib/examination-types';

function AdminGradingQuickStart() {
  const router = useRouter();
  const [assignmentId, setAssignmentId] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  function parseAssignmentId(): number | null {
    const id = Number.parseInt(assignmentId, 10);
    if (Number.isNaN(id) || id <= 0) {
      setErrorMessage('Enter a valid assignment id.');
      return null;
    }
    return id;
  }

  async function handleCalculate(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setMessage('');
    setErrorMessage('');
    const id = parseAssignmentId();
    if (id === null) {
      return;
    }
    try {
      await apiClient.post<AssignmentUserApi>(`/grading/assignments/${id}/calculate`, {});
      setMessage(`Calculated grades for assignment #${id}.`);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Calculation failed');
    }
  }

  function handleOpenResult(): void {
    setMessage('');
    setErrorMessage('');
    const id = parseAssignmentId();
    if (id === null) {
      return;
    }
    router.push(`/dashboard/results/${id}`);
  }

  return (
    <section className="hero-panel">
      <p className="eyebrow">Grading · admin</p>
      <h2>Calculate or inspect results</h2>
      <p className="muted-text">
        Use assignment ids from submitted exams. Calculating aggregates MCQ grades from recorded
        answers.
      </p>
      <form className="admin-grading-row" onSubmit={handleCalculate}>
        <label>
          Assignment ID
          <input
            onChange={(event) => setAssignmentId(event.target.value)}
            placeholder="example: 42"
            type="number"
            value={assignmentId}
          />
        </label>
        <div className="button-row">
          <button className="primary-button" type="submit">
            Calculate grade
          </button>
          <button className="secondary-button" onClick={handleOpenResult} type="button">
            Open result view
          </button>
        </div>
      </form>
      {message ? <p className="success-text">{message}</p> : null}
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
    </section>
  );
}

function StudentResultsList() {
  const [assignments, setAssignments] = useState<AssignmentUserApi[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    void apiClient
      .get<AssignmentUserApi[]>('/assignments/me')
      .then(setAssignments)
      .catch((error: unknown) =>
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load assignments'),
      );
  }, []);

  return (
    <section className="table-card">
      <div className="table-header">
        <h3>Your assignments</h3>
      </div>
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Event</th>
              <th>Status</th>
              <th>Grade</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment) => (
              <tr key={assignment.id}>
                <td>{assignment.id}</td>
                <td>{assignment.examEventId ?? '—'}</td>
                <td>{assignment.status}</td>
                <td>{assignment.grade ?? '—'}</td>
                <td>
                  <Link className="inline-link" href={`/dashboard/results/${assignment.id}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {assignments.length === 0 ? (
              <tr>
                <td colSpan={5}>No assignments yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ResultsPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <DashboardShell>
        <main className="content-panel">
          {user?.role === 'super_admin' ? <AdminGradingQuickStart /> : null}
          {user?.role === 'student' ? (
            <>
              <section className="hero-panel">
                <p className="eyebrow">Results</p>
                <h2>Your scores and corrections</h2>
                <p className="muted-text">
                  Open an assignment to see detailed scores. Corrections appear when the exam allows
                  them.
                </p>
              </section>
              <StudentResultsList />
            </>
          ) : null}
          {user?.role === 'super_admin' ? (
            <p className="muted-text">
              Tip: open a specific assignment with Open result view, or ask a student for their
              assignment id.
            </p>
          ) : null}
        </main>
      </DashboardShell>
    </ProtectedRoute>
  );
}
