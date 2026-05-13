import { AdminResourceConfig } from '@/lib/admin-resource-types';
import { FK_EXAM, FK_EXAM_EVENT, FK_EXAM_INSTANCE, FK_SESSION } from '@/lib/foreign-key-labels';

export const schedulingResources: AdminResourceConfig[] = [
  {
    key: 'examEvents',
    title: 'Exam events',
    description: 'Publish when an exam instance is available within a registration window.',
    endpoint: '/exam-events',
    fields: [
      {
        key: 'examId',
        label: 'Exam',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_EXAM,
      },
      {
        key: 'examInstanceId',
        label: 'Exam instance',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_EXAM_INSTANCE,
      },
      {
        key: 'startDate',
        label: 'Start (ISO UTC)',
        placeholder: '2026-06-01T09:00:00.000Z',
        type: 'text',
      },
      {
        key: 'endDate',
        label: 'End (ISO UTC)',
        placeholder: '2026-06-01T11:00:00.000Z',
        type: 'text',
      },
    ],
  },
  {
    key: 'sessions',
    title: 'Sessions',
    description: 'Live or classroom sessions you can link to published exam windows.',
    endpoint: '/sessions',
    fields: [
      { key: 'courseId', label: 'Course ID', placeholder: 'optional', type: 'number' },
      { key: 'title', label: 'Title', placeholder: 'Workshop Week 4', type: 'text' },
      {
        key: 'date',
        label: 'Date (ISO)',
        placeholder: '2026-06-01T00:00:00.000Z',
        type: 'text',
      },
      {
        key: 'startTime',
        label: 'Start time (ISO)',
        placeholder: '1970-01-01T09:00:00.000Z',
        type: 'text',
      },
      {
        key: 'endTime',
        label: 'End time (ISO)',
        placeholder: '1970-01-01T11:00:00.000Z',
        type: 'text',
      },
      {
        key: 'actualTime',
        label: 'Actual time (ISO)',
        placeholder: 'optional',
        type: 'text',
      },
      { key: 'url', label: 'Session URL', placeholder: 'https://…', type: 'text' },
      { key: 'sessionNumber', label: 'Session number', placeholder: '1', type: 'number' },
    ],
  },
  {
    key: 'sessionExamEvents',
    title: 'Session ↔ exam event',
    description: 'Attach a published exam event to a session for program tracking.',
    endpoint: '/session-exam-events',
    fields: [
      {
        key: 'sessionId',
        label: 'Session',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_SESSION,
      },
      {
        key: 'examEventId',
        label: 'Exam event',
        placeholder: '1',
        type: 'number',
        foreignKeyLookup: FK_EXAM_EVENT,
      },
    ],
  },
];
