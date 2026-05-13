'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import type { AnswerApi, ExamPaperApi } from '@/lib/examination-types';
import Link from 'next/link';

const MILLISECONDS_PER_MINUTE = 60_000;

type ExamTakingViewProps = {
  assignmentId: number;
};

export function ExamTakingView({ assignmentId }: ExamTakingViewProps) {
  const [paper, setPaper] = useState<ExamPaperApi | null>(null);
  const [answers, setAnswers] = useState<AnswerApi[]>([]);
  const [selectedFieldByQuestionId, setSelectedFieldByQuestionId] = useState<
    Record<number, number>
  >({});
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [nowTs, setNowTs] = useState<number>(() => Date.now());

  const loadExamData = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const [paperResponse, answersResponse] = await Promise.all([
        apiClient.get<ExamPaperApi>(`/assignments/${assignmentId}/paper`),
        apiClient.get<AnswerApi[]>(`/answers/assignment/${assignmentId}`),
      ]);
      setPaper(paperResponse);
      setAnswers(answersResponse);
      const nextSelection: Record<number, number> = {};
      answersResponse.forEach((answer) => {
        if (answer.questionId && answer.questionFieldId) {
          nextSelection[answer.questionId] = answer.questionFieldId;
        }
      });
      setSelectedFieldByQuestionId(nextSelection);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load exam');
      setPaper(null);
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId]);

  useEffect(() => {
    void loadExamData();
  }, [loadExamData]);

  useEffect(() => {
    if (!paper?.assignmentStartTime || !paper.examTimeMinutes) {
      return undefined;
    }
    if (paper.assignmentStatus === 'submitted' || paper.assignmentStatus === 'expired') {
      return undefined;
    }
    const intervalId = window.setInterval(() => setNowTs(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, [paper?.assignmentStartTime, paper?.assignmentStatus, paper?.examTimeMinutes]);

  const timerLabel = useMemo(() => {
    if (!paper?.assignmentStartTime || paper.examTimeMinutes == null) {
      return null;
    }
    const startedAtMs = Date.parse(paper.assignmentStartTime);
    const endsAtMs = startedAtMs + paper.examTimeMinutes * MILLISECONDS_PER_MINUTE;
    const deltaMs = Math.max(endsAtMs - nowTs, 0);
    const totalSeconds = Math.floor(deltaMs / 1000);
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [paper?.assignmentStartTime, paper?.examTimeMinutes, nowTs]);

  const isClosedStatus =
    paper?.assignmentStatus === 'submitted' || paper?.assignmentStatus === 'expired';

  async function persistFieldAnswer(questionId: number, questionFieldId: number): Promise<void> {
    setErrorMessage('');
    setMessage('');
    try {
      await apiClient.post<AnswerApi>('/answers/field', {
        assignmentUserId: assignmentId,
        questionId,
        questionFieldId,
      });
      setSelectedFieldByQuestionId((previous) => ({ ...previous, [questionId]: questionFieldId }));
      setMessage('Answer saved');
      const freshAnswers = await apiClient.get<AnswerApi[]>(`/answers/assignment/${assignmentId}`);
      setAnswers(freshAnswers);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not save answer');
    }
  }

  async function handleFileAnswer(event: FormEvent<HTMLFormElement>, questionId: number): Promise<void> {
    event.preventDefault();
    const formEl = event.currentTarget;
    const fileInput = formEl.elements.namedItem('file') as HTMLInputElement;
    const uploadFile = fileInput.files?.[0];
    setErrorMessage('');
    setMessage('');
    if (!uploadFile) {
      setErrorMessage('Choose a file to upload.');
      return;
    }
    try {
      const formData = new FormData();
      formData.append('assignmentUserId', String(assignmentId));
      formData.append('questionId', String(questionId));
      formData.append('file', uploadFile);
      await apiClient.postForm<AnswerApi>('/answers/file', formData);
      formEl.reset();
      setMessage('File submitted');
      const freshAnswers = await apiClient.get<AnswerApi[]>(`/answers/assignment/${assignmentId}`);
      setAnswers(freshAnswers);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Upload failed');
    }
  }

  async function executeSubmitExam(): Promise<void> {
    setErrorMessage('');
    setMessage('');
    try {
      await apiClient.post<unknown>(`/assignments/${assignmentId}/submit`, {});
      setMessage('Exam submitted.');
      await loadExamData();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Submit failed');
    }
  }

  function locateFileAnswer(questionId: number): AnswerApi | undefined {
    return answers.find(
      (answer) => answer.questionId === questionId && answer.filePath !== null && answer.filePath !== '',
    );
  }

  if (isLoading) {
    return <p className="muted-text">Loading exam…</p>;
  }

  if (!paper) {
    return (
      <>
        <p className="error-text">{errorMessage || 'Exam could not be loaded.'}</p>
        <Link className="inline-link" href="/dashboard/my-exams">
          ← Back to my exams
        </Link>
      </>
    );
  }

  return (
    <section className="exam-layout">
      <header className="exam-header">
        <div>
          <p className="eyebrow">Live exam</p>
          <h2>{paper.examTitle ?? `Assignment #${assignmentId}`}</h2>
          <p className="muted-text">
            Event window: {paper.examEventStartDate ?? '—'} → {paper.examEventEndDate ?? '—'}
          </p>
        </div>
        <div className="exam-meta">
          {timerLabel !== null && !isClosedStatus ? (
            <p className="timer-pill">{timerLabel}</p>
          ) : null}
          <p className="status-pill">{paper.assignmentStatus}</p>
          <button className="secondary-button" onClick={() => loadExamData()} type="button">
            Refresh
          </button>
        </div>
      </header>

      {message ? <p className="success-text">{message}</p> : null}
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

      <div className="question-list">
        {paper.questions.map((question) => {
          const hasChoices = question.choices.length > 0;
          const fileAnswer = locateFileAnswer(question.id);
          return (
            <article className="question-card" key={question.id}>
              <div className="question-heading">
                <span className="question-number">{question.questionNumber ?? '?'}</span>
                <p>{question.questionText ?? 'Question'}</p>
              </div>
              {hasChoices ? (
                <div className="choice-list">
                  {question.choices.map((choice) => (
                    <label className="choice-row" key={choice.id}>
                      <input
                        checked={selectedFieldByQuestionId[question.id] === choice.id}
                        disabled={isClosedStatus}
                        name={`question-${question.id}`}
                        onChange={() =>
                          void persistFieldAnswer(question.id, choice.id)
                        }
                        type="radio"
                        value={choice.id}
                      />
                      <span>{choice.choiceText ?? `Option ${choice.id}`}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="file-upload-block">
                  {fileAnswer ? (
                    <p className="muted-text">Uploaded: {fileAnswer.filePath}</p>
                  ) : (
                    <p className="muted-text">
                      Attach your answer file. Existing answers for this question are replaced.
                    </p>
                  )}
                  <form onSubmit={(event) => handleFileAnswer(event, question.id)}>
                    <input disabled={isClosedStatus} name="file" type="file" />
                    <button
                      className="primary-button"
                      disabled={isClosedStatus}
                      type="submit"
                    >
                      Upload answer
                    </button>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <footer className="exam-footer">
        <Link className="inline-link" href="/dashboard/my-exams">
          ← My exams
        </Link>
        <button className="primary-button" disabled={isClosedStatus} onClick={executeSubmitExam} type="button">
          Submit exam
        </button>
      </footer>
    </section>
  );
}
