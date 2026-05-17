import type { AdminRecord, ForeignKeySpec } from '@/lib/admin-resource-types';

function truncateQuestionText(row: AdminRecord, maxChars: number): string {
  const text = row.questionText;
  const source = typeof text === 'string' ? text : String(text ?? '');
  if (source.length <= maxChars) {
    return source || `Question #${row.id}`;
  }

  return `${source.slice(0, maxChars).trim()}…`;
}

export const FK_LANGUAGE: ForeignKeySpec = {
  endpoint: '/languages',
  getLabel: (row) => String(row.name ?? `Language #${row.id}`),
};

export const FK_CATEGORY: ForeignKeySpec = {
  endpoint: '/categories',
  getLabel: (row) => String(row.title ?? `Category #${row.id}`),
};

export const FK_EXAM_TYPE: ForeignKeySpec = {
  endpoint: '/exam-types',
  getLabel: (row) => String(row.name ?? `Exam type #${row.id}`),
};

export const FK_QUESTION_TYPE: ForeignKeySpec = {
  endpoint: '/question-types',
  getLabel: (row) => String(row.type ?? `Question type #${row.id}`),
};

export const FK_EXAM: ForeignKeySpec = {
  endpoint: '/exams',
  getLabel: (row) => String(row.title ?? row.code ?? `Exam #${row.id}`),
};

export const FK_EXAM_INSTANCE: ForeignKeySpec = {
  endpoint: '/exam-instances',
  getLabel: (row) => String(row.name ?? `Instance #${row.id}`),
};

export const FK_START_FORM: ForeignKeySpec = {
  endpoint: '/start-forms',
  getLabel: (row) => String(row.title ?? row.subTitle ?? `Start form #${row.id}`),
};

export const FK_END_FORM: ForeignKeySpec = {
  endpoint: '/end-forms',
  getLabel: (row) => String(row.title ?? row.subTitle ?? `End form #${row.id}`),
};

export const FK_QUESTION: ForeignKeySpec = {
  endpoint: '/questions',
  getLabel: (row) => truncateQuestionText(row, 56),
};

export const FK_ADMIN: ForeignKeySpec = {
  endpoint: '/admins',
  getLabel: (row) => {
    const account = row.account;
    if (account && typeof account.name === 'string' && account.name.trim() !== '') {
      return account.name;
    }
    return `Admin #${row.id}`;
  },
};

export const FK_EXAM_EVENT: ForeignKeySpec = {
  endpoint: '/exam-events',
  getLabel: (row) => {
    const start = row.startDate != null ? String(row.startDate) : '';
    const end = row.endDate != null ? String(row.endDate) : '';
    const windowLabel = [start, end].filter(Boolean).join(' → ');
    return windowLabel || `Exam event #${row.id}`;
  },
};

export const FK_SESSION: ForeignKeySpec = {
  endpoint: '/sessions',
  getLabel: (row) => String(row.title ?? `Session #${row.id}`),
};
