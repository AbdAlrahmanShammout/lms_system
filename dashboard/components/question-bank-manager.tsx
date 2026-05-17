'use client';

import { FormEvent, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Modal } from '@/components/modal';
import { TableCellPopover } from '@/components/table-cell-popover';
import { apiClient } from '@/lib/api-client';
import {
  AdminFormValues,
  AdminRecord,
  AdminResourceConfig,
  AdminResourceField,
} from '@/lib/admin-resource-types';
import { questionBankResources } from '@/lib/question-bank-config';

type FormState = {
  values: AdminFormValues;
  editingId: number | null;
};

type FieldGroups = Record<number, AdminRecord[]>;

type ExamPreviewData = {
  readonly examInstance: AdminRecord;
  readonly exam: AdminRecord | null;
  readonly startForms: AdminRecord[];
  readonly endForms: AdminRecord[];
  readonly questions: AdminRecord[];
  readonly fieldsByQuestionId: FieldGroups;
  readonly examFiles: AdminRecord[];
  readonly questionFilesByQuestionId: FieldGroups;
};

type DraftQuestionField = {
  readonly key: string;
  readonly field: string;
  readonly isCorrect: boolean;
};

type QuestionCreationStep = 'details' | 'grading' | 'answers';

type QuestionCreationStepConfig = {
  readonly key: QuestionCreationStep;
  readonly title: string;
  readonly description: string;
};

const BASE_QUESTION_CREATION_STEPS: QuestionCreationStepConfig[] = [
  {
    key: 'details',
    title: 'Question details',
    description: 'Choose the exam instance, question type, text, and order.',
  },
  {
    key: 'grading',
    title: 'Grading and answer',
    description: 'Set grades, hints, visibility, and type-specific answer setup.',
  },
];

const MCQ_ANSWER_STEP: QuestionCreationStepConfig = {
  key: 'answers',
  title: 'Answer options',
  description: 'Create the MCQ options and mark the correct answer.',
};

const QUESTION_DETAIL_FIELD_KEYS = new Set<string>([
  'examInstanceId',
  'questionTypeId',
  'questionText',
  'questionNumber',
]);

const QUESTION_GRADING_FIELD_KEYS = new Set<string>([
  'correctAnswerGrade',
  'wrongAnswerGrade',
  'hint',
  'showGrade',
  'trueFalseCorrectAnswer',
]);

const COMPACT_QUESTION_FIELD_KEYS = new Set<string>([
  'examInstanceId',
  'questionTypeId',
  'questionNumber',
  'correctAnswerGrade',
  'wrongAnswerGrade',
  'showGrade',
  'trueFalseCorrectAnswer',
]);

const FULL_WIDTH_QUESTION_FIELD_KEYS = new Set<string>([
  'questionText',
  'hint',
]);

const INITIAL_DRAFT_QUESTION_FIELDS: DraftQuestionField[] = [
  { key: 'option-1', field: '', isCorrect: true },
  { key: 'option-2', field: '', isCorrect: false },
  { key: 'option-3', field: '', isCorrect: false },
  { key: 'option-4', field: '', isCorrect: false },
];

const QUESTION_TYPE = {
  MCQ: 'mcq',
  TRUE_FALSE: 'true/false',
} as const;

function parseExamInstanceIdOnRecord(record: AdminRecord): number | null {
  const raw = record.examInstanceId;
  const id = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(id) ? id : null;
}

function parseIdOnRecord(record: AdminRecord, key: string): number | null {
  const raw = record[key];
  const id = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(id) ? id : null;
}

function createDraftQuestionFields(): DraftQuestionField[] {
  return INITIAL_DRAFT_QUESTION_FIELDS.map((field) => ({ ...field }));
}

function getQuestionTypeName(questionType: AdminRecord | null): string {
  return String(questionType?.type ?? '').trim().toLowerCase();
}

function isMcqQuestionType(questionType: AdminRecord | null): boolean {
  return getQuestionTypeName(questionType) === QUESTION_TYPE.MCQ;
}

function isTrueFalseQuestionType(questionType: AdminRecord | null): boolean {
  const typeName = getQuestionTypeName(questionType);
  return typeName === QUESTION_TYPE.TRUE_FALSE
    || typeName === 'true or false'
    || typeName === 'true_false';
}

const QUESTION_RESOURCE_KEY = 'questions';
const QUESTION_FIELD_RESOURCE_KEY = 'questionFields';

function getResource(key: string): AdminResourceConfig {
  const resource = questionBankResources.find((item) => item.key === key);
  if (!resource) {
    throw new Error(`Missing question bank resource: ${key}`);
  }
  return resource;
}

function createEmptyValues(resource: AdminResourceConfig): AdminFormValues {
  return resource.fields.reduce<AdminFormValues>((values, field) => {
    values[field.key] = '';
    return values;
  }, {});
}

function createValuesFromRecord(resource: AdminResourceConfig, record: AdminRecord): AdminFormValues {
  return resource.fields.reduce<AdminFormValues>((values, field) => {
    const value = record[field.key];
    values[field.key] = value === null || value === undefined ? '' : String(value);
    return values;
  }, {});
}

function convertFieldValue(field: AdminResourceField, value: string): string | number | boolean | null {
  if (value.trim() === '') {
    return null;
  }
  if (field.type === 'number') {
    return Number(value);
  }
  if (field.type === 'boolean') {
    return value === 'true';
  }
  return value;
}

function createPayload(resource: AdminResourceConfig, values: AdminFormValues): Record<string, unknown> {
  return resource.fields.reduce<Record<string, unknown>>((payload, field) => {
    const convertedValue = convertFieldValue(field, values[field.key] ?? '');
    if (field.isCreateOnly && convertedValue === null) {
      return payload;
    }
    payload[field.key] = convertedValue;
    return payload;
  }, {});
}

function formatRecordValue(value: AdminRecord[string]): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }
  return String(value);
}

function resolveForeignKeyDisplay(
  field: AdminResourceField,
  raw: AdminRecord[string],
  rowsByEndpoint: Record<string, AdminRecord[]>,
): { text: string; title?: string } {
  const lookup = field.foreignKeyLookup;
  if (!lookup || raw === null || raw === undefined || raw === '') {
    return { text: formatRecordValue(raw), title: undefined };
  }
  const id = typeof raw === 'number' ? raw : Number(raw);
  const title = Number.isFinite(id) ? `ID: ${id}` : undefined;
  if (!Number.isFinite(id)) {
    return { text: String(raw), title: undefined };
  }
  const row = (rowsByEndpoint[lookup.endpoint] ?? []).find((item) => item.id === id);
  if (!row) {
    return { text: `Unknown ref (ID ${id})`, title };
  }
  return { text: lookup.getLabel(row), title };
}

function groupFieldsByQuestionId(fields: AdminRecord[]): FieldGroups {
  return fields.reduce<FieldGroups>((groups, field) => {
    const questionId = typeof field.questionId === 'number' ? field.questionId : Number(field.questionId);
    if (!Number.isFinite(questionId)) {
      return groups;
    }
    groups[questionId] = [...(groups[questionId] ?? []), field];
    return groups;
  }, {});
}

function sortQuestions(first: AdminRecord, second: AdminRecord): number {
  const firstNumber = typeof first.questionNumber === 'number' ? first.questionNumber : Number(first.questionNumber);
  const secondNumber = typeof second.questionNumber === 'number' ? second.questionNumber : Number(second.questionNumber);
  if (Number.isFinite(firstNumber) && Number.isFinite(secondNumber) && firstNumber !== secondNumber) {
    return firstNumber - secondNumber;
  }
  return first.id - second.id;
}

function sortNestedQuestionFields(fields: AdminRecord[]): AdminRecord[] {
  return [...fields].sort((first, second) => first.id - second.id);
}

function getOptionalQuestionNumberLabel(record: AdminRecord): string | null {
  const raw = record.questionNumber;
  if (raw === null || raw === undefined) {
    return null;
  }
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? String(raw) : null;
  }
  const text = String(raw).trim();
  return text === '' ? null : text;
}

function getMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

function getFieldValidationMessage(field: AdminResourceField, values: AdminFormValues): string | null {
  const value = values[field.key]?.trim() ?? '';
  if (value === '') {
    return `${field.label} is required.`;
  }
  if (field.type === 'number' && !Number.isFinite(Number(value))) {
    return `${field.label} must be a valid number.`;
  }
  if (field.type === 'boolean' && value !== 'true' && value !== 'false') {
    return `${field.label} must be True or False.`;
  }
  return null;
}

/** Manages questions and their answer fields in one review workspace. */
export function QuestionBankManager() {
  const questionResource = useMemo(() => getResource(QUESTION_RESOURCE_KEY), []);
  const fieldResource = useMemo(() => getResource(QUESTION_FIELD_RESOURCE_KEY), []);
  const questionTableFields = useMemo(
    () => questionResource.fields.filter((field) => field.isCreateOnly !== true),
    [questionResource],
  );
  const examInstanceField = useMemo(
    () => questionResource.fields.find((field) => field.key === 'examInstanceId'),
    [questionResource],
  );
  const examInstanceLookup = examInstanceField?.foreignKeyLookup ?? null;
  const [questions, setQuestions] = useState<AdminRecord[]>([]);
  const [questionFields, setQuestionFields] = useState<AdminRecord[]>([]);
  const [fkRowsByEndpoint, setFkRowsByEndpoint] = useState<Record<string, AdminRecord[]>>({});
  const [examInstanceFilterId, setExamInstanceFilterId] = useState<string>('');
  const [questionForm, setQuestionForm] = useState<FormState>(() => ({
    values: createEmptyValues(questionResource),
    editingId: null,
  }));
  const [fieldForm, setFieldForm] = useState<FormState>(() => ({
    values: createEmptyValues(fieldResource),
    editingId: null,
  }));
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState<boolean>(false);
  const [isFieldModalOpen, setIsFieldModalOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [modalErrorMessage, setModalErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSubmittingQuestion, setIsSubmittingQuestion] = useState<boolean>(false);
  const [isSubmittingField, setIsSubmittingField] = useState<boolean>(false);
  const [isExamPreviewLoading, setIsExamPreviewLoading] = useState<boolean>(false);
  const [isExamPreviewOpen, setIsExamPreviewOpen] = useState<boolean>(false);
  const [examPreviewData, setExamPreviewData] = useState<ExamPreviewData | null>(null);
  const [questionCreationStep, setQuestionCreationStep] = useState<QuestionCreationStep>('details');
  const [draftQuestionFields, setDraftQuestionFields] = useState<DraftQuestionField[]>(createDraftQuestionFields);
  const rowsByEndpoint = useMemo<Record<string, AdminRecord[]>>(
    () => ({
      ...fkRowsByEndpoint,
      [questionResource.endpoint]: questions,
    }),
    [fkRowsByEndpoint, questionResource.endpoint, questions],
  );
  const fieldsByQuestionId = useMemo<FieldGroups>(
    () => groupFieldsByQuestionId(questionFields),
    [questionFields],
  );
  const sortedQuestions = useMemo<AdminRecord[]>(
    () => [...questions].sort(sortQuestions),
    [questions],
  );
  const examInstanceOptions = useMemo<AdminRecord[]>(() => {
    if (!examInstanceLookup) {
      return [];
    }
    return [...(rowsByEndpoint[examInstanceLookup.endpoint] ?? [])].sort((first, second) => first.id - second.id);
  }, [examInstanceLookup, rowsByEndpoint]);
  const selectedExamInstanceIdNum = useMemo<number | null>(() => {
    if (examInstanceFilterId.trim() === '') {
      return null;
    }
    const parsed = Number(examInstanceFilterId);
    return Number.isFinite(parsed) ? parsed : null;
  }, [examInstanceFilterId]);
  const questionsForSelectedExam = useMemo<AdminRecord[]>(() => {
    if (selectedExamInstanceIdNum === null) {
      return [];
    }
    return sortedQuestions.filter((question) => {
      const id = parseExamInstanceIdOnRecord(question);
      return id === selectedExamInstanceIdNum;
    });
  }, [sortedQuestions, selectedExamInstanceIdNum]);
  const isCreatingQuestion = questionForm.editingId === null;
  const selectedQuestionType = useMemo<AdminRecord | null>(() => {
    const rawQuestionTypeId = questionForm.values.questionTypeId;
    const questionTypeId = rawQuestionTypeId ? Number(rawQuestionTypeId) : Number.NaN;
    if (!Number.isFinite(questionTypeId)) {
      return null;
    }
    return (rowsByEndpoint['/question-types'] ?? []).find((row) => row.id === questionTypeId) ?? null;
  }, [questionForm.values.questionTypeId, rowsByEndpoint]);
  const shouldCreateMcqFields = isCreatingQuestion && isMcqQuestionType(selectedQuestionType);
  const shouldAskTrueFalseAnswer = isCreatingQuestion && isTrueFalseQuestionType(selectedQuestionType);
  const questionCreationSteps = useMemo<QuestionCreationStepConfig[]>(
    () => shouldCreateMcqFields
      ? [...BASE_QUESTION_CREATION_STEPS, MCQ_ANSWER_STEP]
      : BASE_QUESTION_CREATION_STEPS,
    [shouldCreateMcqFields],
  );
  const questionCreationStepConfig = useMemo<QuestionCreationStepConfig>(
    () => questionCreationSteps.find((step) => step.key === questionCreationStep) ?? questionCreationSteps[0],
    [questionCreationStep, questionCreationSteps],
  );
  const questionCreationStepIndex = useMemo<number>(
    () => Math.max(questionCreationSteps.findIndex((step) => step.key === questionCreationStep), 0),
    [questionCreationStep, questionCreationSteps],
  );
  const questionFormFields = useMemo(
    () => {
      if (!isCreatingQuestion) {
        return questionResource.fields.filter((field) => field.isCreateOnly !== true);
      }
      if (questionCreationStep === 'answers') {
        return [];
      }
      const activeKeys = questionCreationStep === 'details'
        ? QUESTION_DETAIL_FIELD_KEYS
        : QUESTION_GRADING_FIELD_KEYS;
      return questionResource.fields.filter((field) => {
        if (!activeKeys.has(field.key)) {
          return false;
        }
        return field.key !== 'trueFalseCorrectAnswer' || shouldAskTrueFalseAnswer;
      });
    },
    [isCreatingQuestion, questionCreationStep, questionResource, shouldAskTrueFalseAnswer],
  );
  const nonEmptyDraftQuestionFields = useMemo<DraftQuestionField[]>(
    () => draftQuestionFields.filter((field) => field.field.trim() !== ''),
    [draftQuestionFields],
  );
  const orphanQuestionFields = useMemo<AdminRecord[]>(() => {
    const idSet = new Set(sortedQuestions.map((question) => question.id));
    return questionFields.filter((fieldRow) => {
      const raw = fieldRow.questionId;
      const questionId = typeof raw === 'number' ? raw : Number(raw);
      if (!Number.isFinite(questionId)) {
        return true;
      }
      return !idSet.has(questionId);
    });
  }, [questionFields, sortedQuestions]);

  useEffect(() => {
    void loadLookupRows();
    void fetchQuestionBank();
  }, []);

  useEffect(() => {
    if (questionCreationStep === 'answers' && !shouldCreateMcqFields) {
      setQuestionCreationStep('grading');
    }
  }, [questionCreationStep, shouldCreateMcqFields]);

  async function loadLookupRows(): Promise<void> {
    const endpoints = [...new Set(
      questionResource.fields.flatMap((field) =>
        field.foreignKeyLookup ? [field.foreignKeyLookup.endpoint] : [],
      ),
    )];
    const next: Record<string, AdminRecord[]> = {};
    await Promise.all(
      endpoints.map(async (endpoint) => {
        try {
          next[endpoint] = await apiClient.get<AdminRecord[]>(endpoint);
        } catch {
          next[endpoint] = [];
        }
      }),
    );
    setFkRowsByEndpoint(next);
  }

  async function fetchQuestionBank(): Promise<void> {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const [nextQuestions, nextQuestionFields] = await Promise.all([
        apiClient.get<AdminRecord[]>(questionResource.endpoint),
        apiClient.get<AdminRecord[]>(fieldResource.endpoint),
      ]);
      setQuestions(nextQuestions);
      setQuestionFields(nextQuestionFields);
    } catch (error) {
      setErrorMessage(getMessage(error, 'Failed to load question bank'));
    } finally {
      setIsLoading(false);
    }
  }

  async function openExamPreviewModal(): Promise<void> {
    if (selectedExamInstanceIdNum === null) {
      setErrorMessage('Select an exam instance before opening preview.');
      return;
    }
    setIsExamPreviewOpen(true);
    setIsExamPreviewLoading(true);
    setErrorMessage('');
    try {
      const [examInstances, exams, startForms, endForms, examFiles, questionFiles] = await Promise.all([
        apiClient.get<AdminRecord[]>('/exam-instances'),
        apiClient.get<AdminRecord[]>('/exams'),
        apiClient.get<AdminRecord[]>('/start-forms'),
        apiClient.get<AdminRecord[]>('/end-forms'),
        apiClient.get<AdminRecord[]>('/exam-files'),
        apiClient.get<AdminRecord[]>('/question-files'),
      ]);
      const examInstance = examInstances.find((row) => row.id === selectedExamInstanceIdNum);
      if (!examInstance) {
        throw new Error('Selected exam instance was not found.');
      }
      const examId = parseIdOnRecord(examInstance, 'examId');
      const startFormId = parseIdOnRecord(examInstance, 'startFormId');
      const endFormId = parseIdOnRecord(examInstance, 'endFormId');
      const selectedQuestions = sortedQuestions.filter((question) => (
        parseExamInstanceIdOnRecord(question) === selectedExamInstanceIdNum
      ));
      const questionIdSet = new Set(selectedQuestions.map((question) => question.id));
      setExamPreviewData({
        examInstance,
        exam: examId === null ? null : exams.find((exam) => exam.id === examId) ?? null,
        startForms: startFormId === null ? [] : startForms.filter((form) => form.id === startFormId),
        endForms: endFormId === null ? [] : endForms.filter((form) => form.id === endFormId),
        questions: selectedQuestions,
        fieldsByQuestionId,
        examFiles: examId === null ? [] : examFiles.filter((file) => parseIdOnRecord(file, 'examId') === examId),
        questionFilesByQuestionId: groupFieldsByQuestionId(
          questionFiles.filter((file) => {
            const questionId = parseIdOnRecord(file, 'questionId');
            return questionId !== null && questionIdSet.has(questionId);
          }),
        ),
      });
    } catch (error) {
      setExamPreviewData(null);
      setErrorMessage(getMessage(error, 'Failed to load exam preview'));
    } finally {
      setIsExamPreviewLoading(false);
    }
  }

  function closeExamPreviewModal(): void {
    setIsExamPreviewOpen(false);
  }

  function closeQuestionModal(): void {
    setIsQuestionModalOpen(false);
    setQuestionForm({ values: createEmptyValues(questionResource), editingId: null });
    setQuestionCreationStep('details');
    setDraftQuestionFields(createDraftQuestionFields());
    setModalErrorMessage('');
  }

  function closeFieldModal(): void {
    setIsFieldModalOpen(false);
    setFieldForm({ values: createEmptyValues(fieldResource), editingId: null });
    setModalErrorMessage('');
  }

  function openCreateQuestionModal(): void {
    setMessage('');
    setErrorMessage('');
    const initialValues = createEmptyValues(questionResource);
    if (selectedExamInstanceIdNum !== null) {
      initialValues.examInstanceId = String(selectedExamInstanceIdNum);
    }
    setQuestionForm({ values: initialValues, editingId: null });
    setQuestionCreationStep('details');
    setDraftQuestionFields(createDraftQuestionFields());
    setModalErrorMessage('');
    setIsQuestionModalOpen(true);
  }

  function openCreateFieldModal(): void {
    setMessage('');
    setErrorMessage('');
    setFieldForm({ values: createEmptyValues(fieldResource), editingId: null });
    setModalErrorMessage('');
    setIsFieldModalOpen(true);
  }

  function getNextQuestionCreationStep(): QuestionCreationStep | null {
    const nextStep = questionCreationSteps[questionCreationStepIndex + 1];
    return nextStep?.key ?? null;
  }

  function validateQuestionFormFields(): boolean {
    if (!isCreatingQuestion) {
      return true;
    }
    const message = questionFormFields
      .map((field) => getFieldValidationMessage(field, questionForm.values))
      .find((result) => result !== null);
    if (message) {
      setModalErrorMessage(message);
      return false;
    }
    return true;
  }

  function validateMcqDraftFields(): boolean {
    if (!shouldCreateMcqFields) {
      return true;
    }
    if (nonEmptyDraftQuestionFields.length < 2) {
      setModalErrorMessage('Add at least two MCQ answer options.');
      return false;
    }
    if (!nonEmptyDraftQuestionFields.some((field) => field.isCorrect)) {
      setModalErrorMessage('Mark one MCQ answer option as correct.');
      return false;
    }
    return true;
  }

  async function createQuestionFields(questionId: number): Promise<void> {
    if (!shouldCreateMcqFields) {
      return;
    }
    await Promise.all(
      nonEmptyDraftQuestionFields.map((field) =>
        apiClient.post<AdminRecord>(fieldResource.endpoint, {
          questionId,
          field: field.field.trim(),
          isCorrect: field.isCorrect,
        }),
      ),
    );
  }

  async function handleQuestionSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const nextStep = isCreatingQuestion ? getNextQuestionCreationStep() : null;
    if (!validateQuestionFormFields()) {
      return;
    }
    if (nextStep !== null) {
      setQuestionCreationStep(nextStep);
      setModalErrorMessage('');
      return;
    }
    if (!validateMcqDraftFields()) {
      return;
    }
    setIsSubmittingQuestion(true);
    setMessage('');
    setErrorMessage('');
    setModalErrorMessage('');
    try {
      const payload = createPayload(questionResource, questionForm.values);
      if (!shouldAskTrueFalseAnswer) {
        delete payload.trueFalseCorrectAnswer;
      }
      if (questionForm.editingId) {
        await apiClient.patch<AdminRecord>(`${questionResource.endpoint}/${questionForm.editingId}`, payload);
        setMessage('Question updated');
      } else {
        const createdQuestion = await apiClient.post<AdminRecord>(questionResource.endpoint, payload);
        await createQuestionFields(createdQuestion.id);
        setMessage('Question created');
      }
      closeQuestionModal();
      await fetchQuestionBank();
    } catch (error) {
      setModalErrorMessage(getMessage(error, 'Failed to save question'));
    } finally {
      setIsSubmittingQuestion(false);
    }
  }

  async function handleFieldSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const message = fieldResource.fields
      .map((field) => getFieldValidationMessage(field, fieldForm.values))
      .find((result) => result !== null);
    if (message) {
      setModalErrorMessage(message);
      return;
    }
    setIsSubmittingField(true);
    setMessage('');
    setErrorMessage('');
    setModalErrorMessage('');
    try {
      const payload = createPayload(fieldResource, fieldForm.values);
      if (fieldForm.editingId) {
        await apiClient.patch<AdminRecord>(`${fieldResource.endpoint}/${fieldForm.editingId}`, payload);
        setMessage('Question field updated');
      } else {
        await apiClient.post<AdminRecord>(fieldResource.endpoint, payload);
        setMessage('Question field created');
      }
      closeFieldModal();
      await fetchQuestionBank();
    } catch (error) {
      setModalErrorMessage(getMessage(error, 'Failed to save question field'));
    } finally {
      setIsSubmittingField(false);
    }
  }

  async function handleDeleteQuestion(question: AdminRecord): Promise<void> {
    setMessage('');
    setErrorMessage('');
    try {
      await apiClient.delete(`${questionResource.endpoint}/${question.id}`);
      setMessage('Question deleted');
      await fetchQuestionBank();
    } catch (error) {
      setErrorMessage(getMessage(error, 'Failed to delete question'));
    }
  }

  async function handleDeleteField(field: AdminRecord): Promise<void> {
    setMessage('');
    setErrorMessage('');
    try {
      await apiClient.delete(`${fieldResource.endpoint}/${field.id}`);
      setMessage('Question field deleted');
      await fetchQuestionBank();
    } catch (error) {
      setErrorMessage(getMessage(error, 'Failed to delete question field'));
    }
  }

  function handleEditQuestion(question: AdminRecord): void {
    setQuestionForm({
      values: createValuesFromRecord(questionResource, question),
      editingId: question.id,
    });
    setModalErrorMessage('');
    setMessage('');
    setErrorMessage('');
    setQuestionCreationStep('details');
    setDraftQuestionFields(createDraftQuestionFields());
    setIsQuestionModalOpen(true);
  }

  function handlePreviousQuestionStep(): void {
    const previousStep = questionCreationSteps[questionCreationStepIndex - 1];
    setQuestionCreationStep(previousStep?.key ?? 'details');
    setModalErrorMessage('');
  }

  function updateDraftQuestionField(key: string, input: Partial<Omit<DraftQuestionField, 'key'>>): void {
    setDraftQuestionFields((currentFields) =>
      currentFields.map((field) => field.key === key ? { ...field, ...input } : field),
    );
  }

  function markDraftQuestionFieldAsCorrect(key: string): void {
    setDraftQuestionFields((currentFields) =>
      currentFields.map((field) => ({ ...field, isCorrect: field.key === key })),
    );
  }

  function addDraftQuestionField(): void {
    setDraftQuestionFields((currentFields) => [
      ...currentFields,
      {
        key: `option-${Date.now()}`,
        field: '',
        isCorrect: false,
      },
    ]);
  }

  function removeDraftQuestionField(key: string): void {
    setDraftQuestionFields((currentFields) =>
      currentFields.length <= 2 ? currentFields : currentFields.filter((field) => field.key !== key),
    );
  }

  function handleEditField(field: AdminRecord): void {
    setFieldForm({
      values: createValuesFromRecord(fieldResource, field),
      editingId: field.id,
    });
    setModalErrorMessage('');
    setMessage('');
    setErrorMessage('');
    setIsFieldModalOpen(true);
  }

  function handlePrepareFieldCreate(question: AdminRecord): void {
    setFieldForm({
      values: {
        ...createEmptyValues(fieldResource),
        questionId: String(question.id),
      },
      editingId: null,
    });
    setModalErrorMessage('');
    setMessage('');
    setErrorMessage('');
    setIsFieldModalOpen(true);
  }

  function renderControl(
    field: AdminResourceField,
    values: AdminFormValues,
    setForm: (updater: (current: FormState) => FormState) => void,
  ) {
    const lookup = field.foreignKeyLookup;
    const value = values[field.key] ?? '';
    const updateValue = (nextValue: string): void => {
      setForm((current) => ({
        ...current,
        values: {
          ...current.values,
          [field.key]: nextValue,
        },
      }));
    };
    if (field.type === 'boolean') {
      return (
        <select onChange={(event) => updateValue(event.target.value)} value={value}>
          <option value="">No value</option>
          <option value="true">True</option>
          <option value="false">False</option>
        </select>
      );
    }
    if (lookup) {
      let lookupRows = [...(rowsByEndpoint[lookup.endpoint] ?? [])].sort((first, second) => first.id - second.id);
      if (lookup.endpoint === questionResource.endpoint && selectedExamInstanceIdNum !== null) {
        lookupRows = lookupRows.filter(
          (row) => parseExamInstanceIdOnRecord(row) === selectedExamInstanceIdNum,
        );
      }
      return (
        <select onChange={(event) => updateValue(event.target.value)} value={value}>
          <option value="">No value</option>
          {lookupRows.map((row) => (
            <option key={row.id} title={`ID: ${row.id}`} value={String(row.id)}>
              {lookup.getLabel(row)}
            </option>
          ))}
        </select>
      );
    }
    return (
      <input
        onChange={(event) => updateValue(event.target.value)}
        placeholder={field.placeholder}
        type={field.type}
        value={value}
      />
    );
  }

  function renderQuestionCell(question: AdminRecord, field: AdminResourceField): ReactNode {
    const raw = question[field.key];
    const resolved = resolveForeignKeyDisplay(field, raw, rowsByEndpoint);
    if (field.foreignKeyLookup && resolved.title !== undefined) {
      return (
        <span className="fk-cell" title={resolved.title}>
          {resolved.text}
        </span>
      );
    }
    if (field.key === 'questionText') {
      const fullText: string = raw === null || raw === undefined ? '' : String(raw);
      return (
        <TableCellPopover fullText={fullText}>
          {formatRecordValue(raw)}
        </TableCellPopover>
      );
    }
    return formatRecordValue(raw);
  }

  function renderFieldCell(fieldRow: AdminRecord, field: AdminResourceField): ReactNode {
    const raw = fieldRow[field.key];
    if (field.key === 'isCorrect') {
      const isCorrect = raw === true;
      const isExplicitFalse = raw === false;
      if (!isCorrect && !isExplicitFalse) {
        return formatRecordValue(raw);
      }
      return <span className={isCorrect ? 'status-pill correct' : 'status-pill'}>{isCorrect ? 'Correct' : 'Incorrect'}</span>;
    }
    const resolved = resolveForeignKeyDisplay(field, raw, rowsByEndpoint);
    if (field.foreignKeyLookup && resolved.title !== undefined) {
      return (
        <span className="fk-cell" title={resolved.title}>
          {resolved.text}
        </span>
      );
    }
    if (field.key === 'field') {
      const fullText: string = raw === null || raw === undefined ? '' : String(raw);
      return (
        <TableCellPopover fullText={fullText}>
          {formatRecordValue(raw)}
        </TableCellPopover>
      );
    }
    return formatRecordValue(raw);
  }

  function getQuestionFieldClassName(field: AdminResourceField): string {
    if (FULL_WIDTH_QUESTION_FIELD_KEYS.has(field.key)) {
      return 'question-create-form-field full-width';
    }
    if (COMPACT_QUESTION_FIELD_KEYS.has(field.key)) {
      return 'question-create-form-field compact';
    }
    return 'question-create-form-field';
  }

  function renderQuestionFormFields(): ReactNode {
    if (questionCreationStep === 'answers') {
      return null;
    }
    return (
      <div className="question-create-field-grid">
        {questionFormFields.map((field) => (
          <label className={getQuestionFieldClassName(field)} key={field.key}>
            {field.label}
            {renderControl(field, questionForm.values, setQuestionForm)}
          </label>
        ))}
      </div>
    );
  }

  function renderDraftQuestionFields(): ReactNode {
    if (!isCreatingQuestion || questionCreationStep !== 'answers') {
      return null;
    }
    return (
      <div className="question-create-options">
        {draftQuestionFields.map((field, index) => (
          <div className="question-create-option-row" key={field.key}>
            <label>
              Option {index + 1}
              <input
                onChange={(event) => updateDraftQuestionField(field.key, { field: event.target.value })}
                placeholder={`Answer option ${index + 1}`}
                type="text"
                value={field.field}
              />
            </label>
            <label className="question-create-correct-option">
              Correct
              <input
                checked={field.isCorrect}
                name="draft-question-correct-field"
                onChange={() => markDraftQuestionFieldAsCorrect(field.key)}
                type="radio"
              />
            </label>
            <button
              className="secondary-button"
              disabled={draftQuestionFields.length <= 2}
              onClick={() => removeDraftQuestionField(field.key)}
              type="button"
            >
              Remove
            </button>
          </div>
        ))}
        <button className="secondary-button" onClick={addDraftQuestionField} type="button">
          Add option
        </button>
      </div>
    );
  }

  function renderPreviewValue(label: string, value: AdminRecord[string]): ReactNode {
    return (
      <div className="exam-preview-detail">
        <dt>{label}</dt>
        <dd>{formatRecordValue(value)}</dd>
      </div>
    );
  }

  function renderPreviewFileList(files: AdminRecord[]): ReactNode {
    if (files.length === 0) {
      return <p className="muted-text">No files linked.</p>;
    }
    return (
      <ul className="exam-preview-file-list">
        {files.map((file) => {
          const path = typeof file.path === 'string' ? file.path : '';
          const fileUrl = path.trim() === '' ? null : apiClient.createFileUrl(path);
          return (
            <li key={file.id}>
              {fileUrl ? (
                <a className="inline-link" href={fileUrl} rel="noreferrer" target="_blank">
                  {path}
                </a>
              ) : (
                formatRecordValue(file.path)
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  function getQuestionTypeDisplay(question: AdminRecord): string {
    const questionTypeId = parseIdOnRecord(question, 'questionTypeId');
    if (questionTypeId === null) {
      return '-';
    }
    const questionType = (rowsByEndpoint['/question-types'] ?? []).find((row) => row.id === questionTypeId);
    return questionType ? String(questionType.type ?? `Question type #${questionTypeId}`) : `Question type #${questionTypeId}`;
  }

  function renderExamPreviewModalBody(): ReactNode {
    if (isExamPreviewLoading) {
      return <p className="muted-text">Loading exam preview...</p>;
    }
    if (!examPreviewData) {
      return <p className="muted-text">No exam preview loaded.</p>;
    }
    return (
      <div className="exam-preview">
        <section className="exam-preview-section">
          <p className="eyebrow">Exam</p>
          <h3>{formatRecordValue(examPreviewData.exam?.title)}</h3>
          <dl className="exam-preview-details-grid">
            {renderPreviewValue('Code', examPreviewData.exam?.code)}
            {renderPreviewValue('Subtitle', examPreviewData.exam?.subTitle)}
            {renderPreviewValue('Status', examPreviewData.exam?.status)}
            {renderPreviewValue('Time minutes', examPreviewData.exam?.examTime)}
            {renderPreviewValue('Grade percentage', examPreviewData.exam?.gradePercentage)}
            {renderPreviewValue('Number of questions', examPreviewData.exam?.numberOfQuestions)}
            {renderPreviewValue('Show correction', examPreviewData.exam?.showCorrection)}
            {renderPreviewValue('Image', examPreviewData.exam?.image)}
          </dl>
          <h4>Exam files</h4>
          {renderPreviewFileList(examPreviewData.examFiles)}
        </section>
        <section className="exam-preview-section">
          <p className="eyebrow">Exam instance</p>
          <h3>{formatRecordValue(examPreviewData.examInstance.name)}</h3>
          <dl className="exam-preview-details-grid">
            {renderPreviewValue('Instance ID', examPreviewData.examInstance.id)}
            {renderPreviewValue('Description', examPreviewData.examInstance.description)}
            {renderPreviewValue('Exam ID', examPreviewData.examInstance.examId)}
          </dl>
        </section>
        <section className="exam-preview-section">
          <h3>Start forms</h3>
          {examPreviewData.startForms.length === 0 ? <p className="muted-text">No start form.</p> : null}
          {examPreviewData.startForms.map((form) => (
            <dl className="exam-preview-details-grid" key={form.id}>
              {renderPreviewValue('Title', form.title)}
              {renderPreviewValue('Subtitle', form.subTitle)}
              {renderPreviewValue('Description', form.description)}
              {renderPreviewValue('Show configuration', form.showConfiguration)}
              {renderPreviewValue('Show condition', form.showCondition)}
              {renderPreviewValue('Image', form.image)}
            </dl>
          ))}
        </section>
        <section className="exam-preview-section">
          <h3>End forms</h3>
          {examPreviewData.endForms.length === 0 ? <p className="muted-text">No end form.</p> : null}
          {examPreviewData.endForms.map((form) => (
            <dl className="exam-preview-details-grid" key={form.id}>
              {renderPreviewValue('Title', form.title)}
              {renderPreviewValue('Subtitle', form.subTitle)}
              {renderPreviewValue('Description', form.description)}
              {renderPreviewValue('Show configuration', form.showConfiguration)}
              {renderPreviewValue('Show condition', form.showCondition)}
              {renderPreviewValue('Image', form.image)}
            </dl>
          ))}
        </section>
        <section className="exam-preview-section">
          <h3>Questions</h3>
          {examPreviewData.questions.length === 0 ? <p className="muted-text">No questions in this exam.</p> : null}
          <div className="exam-preview-question-list">
            {examPreviewData.questions.map((question) => {
              const fields = sortNestedQuestionFields(examPreviewData.fieldsByQuestionId[question.id] ?? []);
              const files = examPreviewData.questionFilesByQuestionId[question.id] ?? [];
              return (
                <article className="exam-preview-question-card" key={question.id}>
                  <p className="question-bank-card-kicker">
                    Question {formatRecordValue(question.questionNumber)}
                    <span className="question-bank-card-kicker-id muted-text"> · ID {question.id}</span>
                  </p>
                  <h4>{formatRecordValue(question.questionText)}</h4>
                  <dl className="exam-preview-details-grid">
                    {renderPreviewValue('Type', getQuestionTypeDisplay(question))}
                    {renderPreviewValue('Correct grade', question.correctAnswerGrade)}
                    {renderPreviewValue('Wrong grade', question.wrongAnswerGrade)}
                    {renderPreviewValue('Show grade', question.showGrade)}
                    {renderPreviewValue('Hint', question.hint)}
                  </dl>
                  <div className="exam-preview-answer-list">
                    <h5>Answer fields</h5>
                    {fields.length === 0 ? <p className="muted-text">No answer fields.</p> : null}
                    {fields.map((field) => (
                      <p className={field.isCorrect === true ? 'status-pill correct' : 'status-pill'} key={field.id}>
                        {formatRecordValue(field.field)} · {field.isCorrect === true ? 'Correct' : 'Incorrect'}
                      </p>
                    ))}
                  </div>
                  <h5>Question files</h5>
                  {renderPreviewFileList(files)}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  function renderQuestionCreationStepper(): ReactNode {
    if (!isCreatingQuestion) {
      return null;
    }
    return (
      <div className="question-create-stepper" aria-label="Create question steps">
        {questionCreationSteps.map((step, index) => {
          const isActive = step.key === questionCreationStep;
          const isComplete = index < questionCreationStepIndex;
          const className = [
            'question-create-step',
            isActive ? 'active' : '',
            isComplete ? 'complete' : '',
          ].filter(Boolean).join(' ');
          return (
            <div className={className} key={step.key}>
              <span className="question-create-step-number">{index + 1}</span>
              <span>
                <strong>{step.title}</strong>
                <small>{step.description}</small>
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  const questionModalTitle: string =
    questionForm.editingId !== null ? 'Edit question' : 'Create question';
  const fieldModalTitle: string =
    fieldForm.editingId !== null ? 'Edit question field' : 'Create question field';
  const questionSubmitButtonLabel: string = isSubmittingQuestion
    ? 'Saving...'
    : questionForm.editingId
      ? 'Update question'
      : getNextQuestionCreationStep() === 'grading'
        ? 'Next: grading'
        : getNextQuestionCreationStep() === 'answers'
          ? 'Next: answer options'
          : 'Create question';

  return (
    <div className="metadata-layout">
      <section className="hero-panel">
        <p className="eyebrow">Question bank</p>
        <h2>Questions with fields</h2>
        <p className="muted-text">
          Pick an exam instance first to load its questions. Each question and its answer options live in their own card;
          answer options use a collapsible section (closed by default). Hover truncated text for the full value.
        </p>
      </section>

      {message ? <p className="success-text">{message}</p> : null}
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

      <div className="table-card question-bank-toolbar-card">
        <div className="table-header">
          <h3>Question bank</h3>
          <div className="table-actions">
            <button
              className="primary-button"
              disabled={selectedExamInstanceIdNum === null}
              onClick={openCreateQuestionModal}
              type="button"
            >
              Add question
            </button>
            <button
              className="secondary-button"
              disabled={selectedExamInstanceIdNum === null}
              onClick={() => void openExamPreviewModal()}
              type="button"
            >
              Preview exam
            </button>
            <button
              className="secondary-button"
              disabled={selectedExamInstanceIdNum === null}
              onClick={openCreateFieldModal}
              type="button"
            >
              Add field
            </button>
            <button className="secondary-button" disabled={isLoading} onClick={fetchQuestionBank} type="button">
              Refresh
            </button>
          </div>
        </div>
        {examInstanceLookup ? (
          <div className="question-bank-filter-row">
            <label htmlFor="question-bank-exam-instance-filter">
              Exam instance
              <select
                disabled={isLoading}
                id="question-bank-exam-instance-filter"
                onChange={(event) => setExamInstanceFilterId(event.target.value)}
                value={examInstanceFilterId}
              >
                <option value="">Select an exam instance…</option>
                {examInstanceOptions.map((row) => (
                  <option key={row.id} title={`ID: ${row.id}`} value={String(row.id)}>
                    {examInstanceLookup.getLabel(row)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}
        {isLoading ? <p className="muted-text question-bank-toolbar-body">Loading question bank...</p> : null}
        {!isLoading && examInstanceLookup && examInstanceOptions.length === 0 ? (
          <p className="muted-text question-bank-toolbar-body">No exam instances available. Create an exam instance first.</p>
        ) : null}
        {!isLoading && examInstanceLookup && examInstanceOptions.length > 0 && selectedExamInstanceIdNum === null ? (
          <p className="muted-text question-bank-toolbar-body">
            Select an exam instance above to view and manage questions for that exam.
          </p>
        ) : null}
        {!isLoading && selectedExamInstanceIdNum !== null && questionsForSelectedExam.length === 0 ? (
          <p className="muted-text question-bank-toolbar-body">
            No questions for this exam instance yet. Add a question to get started.
          </p>
        ) : null}
      </div>

      {!isLoading && selectedExamInstanceIdNum !== null && questionsForSelectedExam.length > 0 ? (
        <div className="question-bank-list">
          {questionsForSelectedExam.map((question) => {
            const nestedFields = sortNestedQuestionFields(fieldsByQuestionId[question.id] ?? []);
            const questionNumberLabel = getOptionalQuestionNumberLabel(question);
            return (
              <article className="table-card question-bank-question-card" key={question.id}>
                <p className="question-bank-card-kicker">
                  Question
                  {questionNumberLabel !== null ? (
                    <>
                      {' '}
                      <span className="question-bank-card-kicker-number">#{questionNumberLabel}</span>
                    </>
                  ) : null}
                  <span className="question-bank-card-kicker-id muted-text"> · ID {question.id}</span>
                </p>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        {questionTableFields.map((field) => (
                          <th key={field.key}>{field.label}</th>
                        ))}
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <span className="fk-cell" title={`ID: ${question.id}`}>
                            {question.id}
                          </span>
                        </td>
                        {questionTableFields.map((field) => (
                          <td key={field.key}>{renderQuestionCell(question, field)}</td>
                        ))}
                        <td>
                          <div className="table-actions">
                            <button
                              className="secondary-button"
                              onClick={() => handleEditQuestion(question)}
                              type="button"
                            >
                              Edit
                            </button>
                            <button
                              className="secondary-button"
                              onClick={() => handlePrepareFieldCreate(question)}
                              type="button"
                            >
                              Add field
                            </button>
                            <button
                              className="danger-button"
                              onClick={() => handleDeleteQuestion(question)}
                              type="button"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <details className="question-bank-nested question-bank-fields-disclosure disclosure-block">
                  <summary className="question-bank-fields-summary">
                    <span className="question-bank-fields-summary-title">Answer options</span>
                    <span className="question-bank-fields-summary-count">{nestedFields.length}</span>
                  </summary>
                  <div className="question-bank-fields-body">
                    {nestedFields.length === 0 ? (
                      <p className="muted-text question-bank-nested-empty">No answer options for this question yet.</p>
                    ) : (
                      <div className="table-scroll">
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              {fieldResource.fields.map((field) => (
                                <th key={field.key}>{field.label}</th>
                              ))}
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {nestedFields.map((fieldRow) => (
                              <tr key={fieldRow.id}>
                                <td>
                                  <span className="fk-cell" title={`ID: ${fieldRow.id}`}>
                                    {fieldRow.id}
                                  </span>
                                </td>
                                {fieldResource.fields.map((field) => (
                                  <td key={field.key}>{renderFieldCell(fieldRow, field)}</td>
                                ))}
                                <td>
                                  <div className="table-actions">
                                    <button
                                      className="secondary-button"
                                      onClick={() => handleEditField(fieldRow)}
                                      type="button"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      className="danger-button"
                                      onClick={() => handleDeleteField(fieldRow)}
                                      type="button"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      ) : null}

      {!isLoading && orphanQuestionFields.length > 0 ? (
        <div className="table-card question-bank-orphan-card">
          <p className="question-bank-nested-heading">Fields not under a loaded question</p>
          <p className="muted-text question-bank-orphan-note">
            These rows reference a missing question or an invalid question id. Fix or delete them to keep the bank
            consistent.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  {fieldResource.fields.map((field) => (
                    <th key={field.key}>{field.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortNestedQuestionFields(orphanQuestionFields).map((fieldRow) => (
                  <tr key={fieldRow.id}>
                    <td>
                      <span className="fk-cell" title={`ID: ${fieldRow.id}`}>
                        {fieldRow.id}
                      </span>
                    </td>
                    {fieldResource.fields.map((field) => (
                      <td key={field.key}>{renderFieldCell(fieldRow, field)}</td>
                    ))}
                    <td>
                      <div className="table-actions">
                        <button
                          className="secondary-button"
                          onClick={() => handleEditField(fieldRow)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          className="danger-button"
                          onClick={() => handleDeleteField(fieldRow)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <Modal isOpen={isQuestionModalOpen} onClose={closeQuestionModal} title={questionModalTitle}>
        <form className="form-card" onSubmit={handleQuestionSubmit}>
          {renderQuestionCreationStepper()}
          {isCreatingQuestion ? (
            <div className="question-create-step-intro">
              <p className="eyebrow">Step {questionCreationStepIndex + 1} of {questionCreationSteps.length}</p>
              <h3>{questionCreationStepConfig.title}</h3>
              <p className="muted-text">{questionCreationStepConfig.description}</p>
            </div>
          ) : null}
          {renderQuestionFormFields()}
          {renderDraftQuestionFields()}
          <div className="button-row">
            <button className="primary-button" disabled={isSubmittingQuestion} type="submit">
              {questionSubmitButtonLabel}
            </button>
            {isCreatingQuestion && questionCreationStepIndex > 0 ? (
              <button className="secondary-button" onClick={handlePreviousQuestionStep} type="button">
                Back
              </button>
            ) : null}
            <button className="secondary-button" onClick={closeQuestionModal} type="button">
              Cancel
            </button>
          </div>
          {modalErrorMessage && isQuestionModalOpen ? <p className="error-text">{modalErrorMessage}</p> : null}
        </form>
      </Modal>

      <Modal isOpen={isExamPreviewOpen} onClose={closeExamPreviewModal} title="Exam preview">
        {renderExamPreviewModalBody()}
      </Modal>

      <Modal isOpen={isFieldModalOpen} onClose={closeFieldModal} title={fieldModalTitle}>
        <form className="form-card" onSubmit={handleFieldSubmit}>
          {fieldResource.fields.map((field) => (
            <label key={field.key}>
              {field.label}
              {renderControl(field, fieldForm.values, setFieldForm)}
            </label>
          ))}
          <div className="button-row">
            <button className="primary-button" disabled={isSubmittingField} type="submit">
              {isSubmittingField ? 'Saving...' : fieldForm.editingId ? 'Update field' : 'Create field'}
            </button>
            <button className="secondary-button" onClick={closeFieldModal} type="button">
              Cancel
            </button>
          </div>
          {modalErrorMessage && isFieldModalOpen ? <p className="error-text">{modalErrorMessage}</p> : null}
        </form>
      </Modal>
    </div>
  );
}
