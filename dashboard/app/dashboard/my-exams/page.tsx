'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { StudentOnlyRoute } from '@/components/student-only-route';
import { apiClient } from '@/lib/api-client';
import type { AssignmentUserApi, StudentOpenExamEventApi } from '@/lib/examination-types';

export default function MyExamsPage() {
  const [examEventId, setExamEventId] = useState<string>('');
  const [openEvents, setOpenEvents] = useState<StudentOpenExamEventApi[]>([]);
  const [assignments, setAssignments] = useState<AssignmentUserApi[]>([]);
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoadingOpen, setIsLoadingOpen] = useState<boolean>(true);

  async function loadAssignments(): Promise<void> {
    setErrorMessage('');
    try {
      const rows = await apiClient.get<AssignmentUserApi[]>('/assignments/me');
      setAssignments(rows);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load assignments');
    }
  }

  async function loadOpenEvents(): Promise<void> {
    setIsLoadingOpen(true);
    setErrorMessage('');
    try {
      const rows = await apiClient.get<StudentOpenExamEventApi[]>('/exam-events/open');
      setOpenEvents(rows);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load open exam events');
    } finally {
      setIsLoadingOpen(false);
    }
  }

  useEffect(() => {
    void loadAssignments();
    void loadOpenEvents();
  }, []);

  async function startOrContinueExamEvent(examEventIdValue: number): Promise<void> {
    setMessage('');
    setErrorMessage('');
    try {
      const row = await apiClient.post<AssignmentUserApi>('/assignments/start', {
        examEventId: examEventIdValue,
      });
      setMessage(`Assignment #${row.id} is ready.`);
      await loadAssignments();
      await loadOpenEvents();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not start exam');
    }
  }

  async function handleStartById(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const parsedEventId = Number.parseInt(examEventId, 10);
    if (Number.isNaN(parsedEventId) || parsedEventId <= 0) {
      setErrorMessage('Enter a valid exam event id.');
      return;
    }
    await startOrContinueExamEvent(parsedEventId);
  }

  function resolveAssignmentForEvent(examEventIdValue: number): AssignmentUserApi | undefined {
    return assignments.find((assignment) => assignment.examEventId === examEventIdValue);
  }

  return (
    <StudentOnlyRoute>
      <DashboardShell>
        <main className="content-panel">
          <section className="hero-panel">
            <p className="eyebrow">My exams</p>
            <h2>Available exams and your assignments</h2>
            <p className="muted-text">
              Exams appear here when an administrator has scheduled an event that is open right now.
              Use Start to create or resume your attempt, then open the assignment to answer
              questions.
            </p>
          </section>

          {message ? <p className="success-text">{message}</p> : null}
          {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

          <section className="table-card">
            <div className="table-header">
              <h3>Available now</h3>
              <button className="secondary-button" disabled={isLoadingOpen} onClick={() => loadOpenEvents()} type="button">
                Refresh
              </button>
            </div>
            {isLoadingOpen ? (
              <p className="muted-text">Loading published exams…</p>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Exam</th>
                      <th>Code</th>
                      <th>Event</th>
                      <th>Window</th>
                      <th>Your attempt</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {openEvents.map((examEventRow) => {
                      const assignment = resolveAssignmentForEvent(examEventRow.id);
                      return (
                        <tr key={examEventRow.id}>
                          <td>{examEventRow.examTitle ?? '—'}</td>
                          <td>{examEventRow.examCode ?? '—'}</td>
                          <td>{examEventRow.id}</td>
                          <td>
                            {examEventRow.startDate ?? '—'} → {examEventRow.endDate ?? '—'}
                          </td>
                          <td>
                            {assignment ? (
                              <>
                                #{assignment.id} · {assignment.status}
                              </>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td>
                            <div className="table-actions">
                              {!assignment ||
                              (assignment.status !== 'submitted' &&
                                assignment.status !== 'expired') ? (
                                <button
                                  className="secondary-button"
                                  onClick={() => startOrContinueExamEvent(examEventRow.id)}
                                  type="button"
                                >
                                  {assignment ? 'Sync attempt' : 'Start'}
                                </button>
                              ) : (
                                <span className="muted-text">
                                  {assignment.status === 'submitted' ? 'Submitted' : 'Closed'}
                                </span>
                              )}
                              {assignment ? (
                                <Link className="inline-link" href={`/dashboard/my-exams/${assignment.id}`}>
                                  Open
                                </Link>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {openEvents.length === 0 ? (
                      <tr>
                        <td colSpan={6}>
                          No exam events are open for registration right now. Check back later or ask your
                          instructor.
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <details className="form-card disclosure-block">
            <summary>Join using an exam event ID</summary>
            <p className="muted-text">
              Optional fallback if your institution shares a numeric event id outside the dashboard.
            </p>
            <form className="form-stack" onSubmit={handleStartById}>
              <label>
                Exam event ID
                <input
                  onChange={(event) => setExamEventId(event.target.value)}
                  placeholder="example: 3"
                  type="number"
                  value={examEventId}
                />
              </label>
              <button className="primary-button" type="submit">
                Start exam
              </button>
            </form>
          </details>

          <section className="table-card">
            <div className="table-header">
              <h3>All assignments</h3>
              <button className="secondary-button" onClick={() => loadAssignments()} type="button">
                Refresh
              </button>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>{assignment.id}</td>
                      <td>{assignment.examEventId ?? '—'}</td>
                      <td>{assignment.status}</td>
                      <td>
                        <Link className="inline-link" href={`/dashboard/my-exams/${assignment.id}`}>
                          Open
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {assignments.length === 0 ? (
                    <tr>
                      <td colSpan={4}>No assignments yet.</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </DashboardShell>
    </StudentOnlyRoute>
  );
}
