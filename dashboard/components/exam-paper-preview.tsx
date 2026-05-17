'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Modal } from '@/components/modal';
import { apiClient } from '@/lib/api-client';
import type { AdminRecord } from '@/lib/admin-resource-types';

type FieldGroups = Record<number, AdminRecord[]>;

type ExamPaperPreviewData = {
  readonly examInstance: AdminRecord;
  readonly exam: AdminRecord | null;
  readonly startForms: AdminRecord[];
  readonly endForms: AdminRecord[];
  readonly questions: AdminRecord[];
  readonly fieldsByQuestionId: FieldGroups;
  readonly questionTypesById: Record<number, AdminRecord>;
  readonly examFiles: AdminRecord[];
  readonly questionFilesByQuestionId: FieldGroups;
};

function formatRecordValue(value: AdminRecord[string]): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }
  return String(value);
}

function parseRecordId(record: AdminRecord, key: string): number | null {
  const raw = record[key];
  const id = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(id) ? id : null;
}

function groupRecordsById(records: AdminRecord[], key: string): FieldGroups {
  return records.reduce<FieldGroups>((groups, record) => {
    const id = parseRecordId(record, key);
    if (id === null) {
      return groups;
    }
    groups[id] = [...(groups[id] ?? []), record];
    return groups;
  }, {});
}

function sortQuestions(first: AdminRecord, second: AdminRecord): number {
  const firstNumber = Number(first.questionNumber);
  const secondNumber = Number(second.questionNumber);
  if (Number.isFinite(firstNumber) && Number.isFinite(secondNumber) && firstNumber !== secondNumber) {
    return firstNumber - secondNumber;
  }
  return first.id - second.id;
}

function sortRecordsById(records: AdminRecord[]): AdminRecord[] {
  return [...records].sort((first, second) => first.id - second.id);
}

function getFileUrl(record: AdminRecord): string | null {
  const path = record.path;
  if (typeof path !== 'string' || path.trim() === '') {
    return null;
  }
  return apiClient.createFileUrl(path);
}

function getQuestionTypeLabel(question: AdminRecord, questionTypesById: Record<number, AdminRecord>): string {
  const questionTypeId = parseRecordId(question, 'questionTypeId');
  if (questionTypeId === null) {
    return '-';
  }
  const questionType = questionTypesById[questionTypeId];
  return String(questionType?.type ?? `Question type #${questionTypeId}`);
}

function getExamOptionLabel(examInstance: AdminRecord, examsById: Record<number, AdminRecord>): string {
  const examId = parseRecordId(examInstance, 'examId');
  const examTitle = examId === null ? null : examsById[examId]?.title;
  return [
    formatRecordValue(examTitle),
    formatRecordValue(examInstance.name),
    `#${examInstance.id}`,
  ].join(' · ');
}

/** Shows a paper-style admin preview of an exam instance. */
export function ExamPaperPreview() {
  const [exams, setExams] = useState<AdminRecord[]>([]);
  const [examInstances, setExamInstances] = useState<AdminRecord[]>([]);
  const [selectedExamInstanceId, setSelectedExamInstanceId] = useState<string>('');
  const [previewData, setPreviewData] = useState<ExamPaperPreviewData | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState<boolean>(false);
  const [isLoadingPreview, setIsLoadingPreview] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const examsById = useMemo<Record<number, AdminRecord>>(
    () => exams.reduce<Record<number, AdminRecord>>((map, exam) => ({ ...map, [exam.id]: exam }), {}),
    [exams],
  );

  useEffect(() => {
    async function loadCatalog(): Promise<void> {
      setIsLoadingCatalog(true);
      setErrorMessage('');
      try {
        const [nextExams, nextExamInstances] = await Promise.all([
          apiClient.get<AdminRecord[]>('/exams'),
          apiClient.get<AdminRecord[]>('/exam-instances'),
        ]);
        setExams(nextExams);
        setExamInstances(nextExamInstances);
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Failed to load exams');
      } finally {
        setIsLoadingCatalog(false);
      }
    }
    void loadCatalog();
  }, []);

  async function openPreview(): Promise<void> {
    const examInstanceId = Number(selectedExamInstanceId);
    if (!Number.isFinite(examInstanceId)) {
      setErrorMessage('Select an exam instance before preview.');
      return;
    }
    setIsPreviewOpen(true);
    setIsLoadingPreview(true);
    setErrorMessage('');
    try {
      const [
        questions,
        questionFields,
        questionTypes,
        startForms,
        endForms,
        examFiles,
        questionFiles,
      ] = await Promise.all([
        apiClient.get<AdminRecord[]>('/questions'),
        apiClient.get<AdminRecord[]>('/question-fields'),
        apiClient.get<AdminRecord[]>('/question-types'),
        apiClient.get<AdminRecord[]>('/start-forms'),
        apiClient.get<AdminRecord[]>('/end-forms'),
        apiClient.get<AdminRecord[]>('/exam-files'),
        apiClient.get<AdminRecord[]>('/question-files'),
      ]);
      const examInstance = examInstances.find((item) => item.id === examInstanceId);
      if (!examInstance) {
        throw new Error('Selected exam instance was not found.');
      }
      const examId = parseRecordId(examInstance, 'examId');
      const startFormId = parseRecordId(examInstance, 'startFormId');
      const endFormId = parseRecordId(examInstance, 'endFormId');
      const previewQuestions = questions
        .filter((question) => parseRecordId(question, 'examInstanceId') === examInstanceId)
        .sort(sortQuestions);
      const questionIdSet = new Set(previewQuestions.map((question) => question.id));
      setPreviewData({
        examInstance,
        exam: examId === null ? null : examsById[examId] ?? null,
        startForms: startFormId === null ? [] : startForms.filter((form) => form.id === startFormId),
        endForms: endFormId === null ? [] : endForms.filter((form) => form.id === endFormId),
        questions: previewQuestions,
        fieldsByQuestionId: groupRecordsById(questionFields, 'questionId'),
        questionTypesById: questionTypes.reduce<Record<number, AdminRecord>>(
          (map, questionType) => ({ ...map, [questionType.id]: questionType }),
          {},
        ),
        examFiles: examId === null ? [] : examFiles.filter((file) => parseRecordId(file, 'examId') === examId),
        questionFilesByQuestionId: groupRecordsById(
          questionFiles.filter((file) => {
            const questionId = parseRecordId(file, 'questionId');
            return questionId !== null && questionIdSet.has(questionId);
          }),
          'questionId',
        ),
      });
    } catch (error) {
      setPreviewData(null);
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load preview');
    } finally {
      setIsLoadingPreview(false);
    }
  }

  function closePreview(): void {
    setIsPreviewOpen(false);
  }

  function renderFormIntro(): ReactNode {
    if (!previewData) {
      return null;
    }
    const startForm = previewData.startForms[0];
    return (
      <section className="exam-paper-form-card">
        <p className="eyebrow">Exam preview</p>
        <h2>{formatRecordValue(previewData.exam?.title)}</h2>
        <p className="muted-text">{formatRecordValue(previewData.exam?.subTitle)}</p>
        <div className="exam-paper-meta-row">
          <span>Code: {formatRecordValue(previewData.exam?.code)}</span>
          <span>Time: {formatRecordValue(previewData.exam?.examTime)} minutes</span>
          <span>Questions: {formatRecordValue(previewData.exam?.numberOfQuestions)}</span>
        </div>
        {previewData.exam?.image ? (
          <img
            alt=""
            className="exam-paper-cover-image"
            src={String(previewData.exam.image)}
          />
        ) : null}
        {startForm ? (
          <div className="exam-paper-instructions">
            <h3>{formatRecordValue(startForm.title)}</h3>
            <p>{formatRecordValue(startForm.subTitle)}</p>
            <p>{formatRecordValue(startForm.description)}</p>
          </div>
        ) : null}
        {renderFileLinks(previewData.examFiles, 'Exam attachments')}
      </section>
    );
  }

  function renderFileLinks(files: AdminRecord[], title: string): ReactNode {
    if (files.length === 0) {
      return null;
    }
    return (
      <div className="exam-paper-files">
        <p>{title}</p>
        {files.map((file) => {
          const fileUrl = getFileUrl(file);
          return fileUrl ? (
            <a className="inline-link" href={fileUrl} key={file.id} rel="noreferrer" target="_blank">
              {formatRecordValue(file.path)}
            </a>
          ) : (
            <span key={file.id}>{formatRecordValue(file.path)}</span>
          );
        })}
      </div>
    );
  }

  function renderQuestion(question: AdminRecord, index: number): ReactNode {
    if (!previewData) {
      return null;
    }
    const fields = sortRecordsById(previewData.fieldsByQuestionId[question.id] ?? []);
    const files = previewData.questionFilesByQuestionId[question.id] ?? [];
    return (
      <article className="exam-paper-question" key={question.id}>
        <div className="exam-paper-question-header">
          <div>
            <p className="eyebrow">Question {formatRecordValue(question.questionNumber) || index + 1}</p>
            <h3>{formatRecordValue(question.questionText)}</h3>
          </div>
          <span className="status-pill">{getQuestionTypeLabel(question, previewData.questionTypesById)}</span>
        </div>
        {question.hint ? <p className="muted-text">Hint: {formatRecordValue(question.hint)}</p> : null}
        <div className="exam-paper-grade-row">
          <span>Correct grade: {formatRecordValue(question.correctAnswerGrade)}</span>
          <span>Wrong grade: {formatRecordValue(question.wrongAnswerGrade)}</span>
          <span>Show grade: {formatRecordValue(question.showGrade)}</span>
        </div>
        {fields.length > 0 ? (
          <div className="exam-paper-options">
            {fields.map((field) => (
              <label className="exam-paper-option" key={field.id}>
                <input disabled name={`preview-question-${question.id}`} type="radio" />
                <span>{formatRecordValue(field.field)}</span>
                {field.isCorrect === true ? <strong>Correct answer</strong> : null}
              </label>
            ))}
          </div>
        ) : (
          <div className="exam-paper-upload-placeholder">
            <span>File answer upload area</span>
          </div>
        )}
        {renderFileLinks(files, 'Question attachments')}
      </article>
    );
  }

  function renderEnding(): ReactNode {
    if (!previewData) {
      return null;
    }
    const endForm = previewData.endForms[0];
    if (!endForm) {
      return null;
    }
    return (
      <section className="exam-paper-form-card">
        <p className="eyebrow">End screen</p>
        <h3>{formatRecordValue(endForm.title)}</h3>
        <p>{formatRecordValue(endForm.subTitle)}</p>
        <p className="muted-text">{formatRecordValue(endForm.description)}</p>
      </section>
    );
  }

  function renderPreviewBody(): ReactNode {
    if (isLoadingPreview) {
      return <p className="muted-text">Loading paper preview...</p>;
    }
    if (!previewData) {
      return <p className="muted-text">No preview loaded.</p>;
    }
    return (
      <div className="exam-paper-preview">
        {renderFormIntro()}
        <section className="exam-paper-form-card">
          <p className="eyebrow">Instance</p>
          <h3>{formatRecordValue(previewData.examInstance.name)}</h3>
          <p className="muted-text">{formatRecordValue(previewData.examInstance.description)}</p>
        </section>
        {previewData.questions.map((question, index) => renderQuestion(question, index))}
        {previewData.questions.length === 0 ? (
          <section className="exam-paper-form-card">
            <p className="muted-text">No questions have been added to this exam instance.</p>
          </section>
        ) : null}
        {renderEnding()}
      </div>
    );
  }

  return (
    <section className="table-card exam-paper-preview-panel">
      <div className="table-header">
        <div>
          <p className="eyebrow">Exam preview</p>
          <h3>Paper preview</h3>
          <p className="muted-text">Open a student-like paper preview for any exam instance.</p>
        </div>
        <button
          className="primary-button"
          disabled={isLoadingCatalog || selectedExamInstanceId.trim() === ''}
          onClick={() => void openPreview()}
          type="button"
        >
          Preview exam
        </button>
      </div>
      <label className="exam-paper-preview-selector">
        Exam instance
        <select
          disabled={isLoadingCatalog}
          onChange={(event) => setSelectedExamInstanceId(event.target.value)}
          value={selectedExamInstanceId}
        >
          <option value="">Select an exam instance...</option>
          {sortRecordsById(examInstances).map((examInstance) => (
            <option key={examInstance.id} value={String(examInstance.id)}>
              {getExamOptionLabel(examInstance, examsById)}
            </option>
          ))}
        </select>
      </label>
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
      <Modal isOpen={isPreviewOpen} onClose={closePreview} title="Paper preview">
        {renderPreviewBody()}
      </Modal>
    </section>
  );
}
