import { AdminResourceConfig, FileResourceConfig } from '@/lib/admin-resource-types';
import {
  FK_EXAM,
  FK_EXAM_INSTANCE,
  FK_QUESTION,
  FK_QUESTION_TYPE,
} from '@/lib/foreign-key-labels';

export const questionBankResources: AdminResourceConfig[] = [
  {
    key: 'questions',
    title: 'Questions',
    description: 'Create questions linked to exam instances and question types.',
    endpoint: '/questions',
    fields: [
      {
        key: 'examInstanceId',
        label: 'Exam instance',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_EXAM_INSTANCE,
      },
      {
        key: 'questionTypeId',
        label: 'Question type',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_QUESTION_TYPE,
      },
      { key: 'questionText', label: 'Question text', placeholder: 'What is TypeScript?', type: 'text' },
      { key: 'questionNumber', label: 'Question number', placeholder: '1', type: 'number' },
      { key: 'correctAnswerGrade', label: 'Correct grade', placeholder: '5', type: 'number' },
      { key: 'wrongAnswerGrade', label: 'Wrong grade', placeholder: '0', type: 'number' },
      { key: 'hint', label: 'Hint', placeholder: 'Think about typing', type: 'text' },
      { key: 'showGrade', label: 'Show grade', placeholder: 'true', type: 'boolean' },
      {
        key: 'trueFalseCorrectAnswer',
        label: 'True/False correct answer',
        placeholder: 'true',
        type: 'boolean',
        isCreateOnly: true,
      },
    ],
  },
  {
    key: 'questionFields',
    title: 'Question Fields',
    description: 'Manage answer options and correctness flags for MCQ and True/False questions.',
    endpoint: '/question-fields',
    fields: [
      {
        key: 'questionId',
        label: 'Question',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_QUESTION,
      },
      { key: 'field', label: 'Answer option', placeholder: 'A typed superset of JavaScript', type: 'text' },
      { key: 'isCorrect', label: 'Is correct', placeholder: 'true', type: 'boolean' },
    ],
  },
];

export const fileResources: FileResourceConfig[] = [
  {
    title: 'Exam Files',
    description: 'Upload PDFs or images linked to an exam.',
    endpoint: '/exam-files',
    parentKey: 'examId',
    parentLabel: 'Exam',
    parentPlaceholder: '1',
    parentForeignKeyLookup: FK_EXAM,
  },
  {
    title: 'Question Files',
    description: 'Upload PDFs or images linked to a question.',
    endpoint: '/question-files',
    parentKey: 'questionId',
    parentLabel: 'Question',
    parentPlaceholder: '1',
    parentForeignKeyLookup: FK_QUESTION,
  },
];
