'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { apiClient } from '@/lib/api-client';
import type { AssignmentUserApi, CorrectionAnswerApi } from '@/lib/examination-types';

type ResultDetailViewProps = {
  assignmentId: number;
};

export function ResultDetailView({ assignmentId }: ResultDetailViewProps) {
  const { user } = useAuth();
  const [result, setResult] = useState<AssignmentUserApi | null>(null);
  const [corrections, setCorrections] = useState<CorrectionAnswerApi[] | null>(null);
  const [correctionNote, setCorrectionNote] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadResult = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const assignmentResult = await apiClient.get<AssignmentUserApi>(
        `/grading/assignments/${assignmentId}/result`,
      );
      setResult(assignmentResult);
      setCorrections(null);
      setCorrectionNote('');
      try {
        const correctionRows = await apiClient.get<CorrectionAnswerApi[]>(
          `/grading/assignments/${assignmentId}/correction`,
        );
        setCorrections(correctionRows);
      } catch (error) {
        if (user?.role !== 'student') {
          setCorrectionNote('');
          return;
        }
        const message = error instanceof Error ? error.message : 'Corrections unavailable.';
        setCorrectionNote(message);
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not load result');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId, user?.role]);

  useEffect(() => {
    void loadResult();
  }, [loadResult]);

  async function executeCalculateGrade(): Promise<void> {
    if (user?.role !== 'super_admin') {
      return;
    }
    setErrorMessage('');
    try {
      await apiClient.post<AssignmentUserApi>(
        `/grading/assignments/${assignmentId}/calculate`,
        {},
      );
      await loadResult();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Calculation failed');
    }
  }

  if (isLoading) {
    return <p className="muted-text">Loading result…</p>;
  }

  if (!result) {
    return (
      <>
        <p className="error-text">{errorMessage || 'Result not found.'}</p>
        <Link className="inline-link" href="/dashboard/results">
          ← Results list
        </Link>
      </>
    );
  }

  return (
    <section className="result-layout">
      <header className="exam-header">
        <div>
          <p className="eyebrow">Assignment result</p>
          <h2>Assignment #{result.id}</h2>
          <p className="muted-text">Exam event #{result.examEventId ?? '—'}</p>
        </div>
        <div className="exam-meta">
          <p className="status-pill">{result.status}</p>
          {user?.role === 'super_admin' ? (
            <button className="primary-button" onClick={executeCalculateGrade} type="button">
              Recalculate grade
            </button>
          ) : null}
          <button className="secondary-button" onClick={() => loadResult()} type="button">
            Refresh
          </button>
        </div>
      </header>

      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

      <div className="result-summary">
        <article className="feature-card">
          <h3>Score</h3>
          <p className="score-value">{result.grade ?? '—'}</p>
          <p className="muted-text">
            Correct {result.correctAnswersCount ?? '—'} · Wrong {result.wrongAnswersCount ?? '—'}
          </p>
        </article>
        <article className="feature-card">
          <h3>Timing</h3>
          <p>Started: {result.startTime ?? '—'}</p>
          <p>Ended: {result.endTime ?? '—'}</p>
        </article>
      </div>

      {correctionNote ? <p className="muted-text">{correctionNote}</p> : null}

      {corrections && corrections.length > 0 ? (
        <div className="correction-list">
          <h3>Corrections</h3>
          {corrections.map((row) => (
            <article className="correction-card" key={row.answerId}>
              <p className="question-heading">
                <strong>{row.questionText ?? 'Question'}</strong>
              </p>
              <p className="muted-text">Your choice: {row.selectedField ?? '—'}</p>
              <p className="muted-text">
                Result:{' '}
                {row.isSelectedFieldCorrect === null
                  ? '—'
                  : row.isSelectedFieldCorrect
                    ? 'Correct'
                    : 'Incorrect'}
              </p>
              {row.correctFields.length > 0 ? (
                <div>
                  <p className="muted-text">Correct options</p>
                  <ul>
                    {row.correctFields.map((field) => (
                      <li key={field.id}>{field.field}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {row.filePath ? <p className="muted-text">File: {row.filePath}</p> : null}
              <p className="muted-text">Points: {row.dueGrade ?? '—'}</p>
            </article>
          ))}
        </div>
      ) : null}

      <Link className="inline-link" href="/dashboard/results">
        ← Back to results
      </Link>
    </section>
  );
}
