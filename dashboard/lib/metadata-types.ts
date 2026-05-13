export type MetadataResourceKey = 'languages' | 'categories' | 'examTypes' | 'questionTypes';

export type MetadataField = {
  key: string;
  label: string;
  placeholder: string;
};

export type MetadataResourceConfig = {
  key: MetadataResourceKey;
  title: string;
  description: string;
  endpoint: string;
  fields: MetadataField[];
};

export type MetadataRecord = {
  id: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: string | number | undefined | null;
};

export type MetadataFormValues = Record<string, string>;

export const metadataResources: MetadataResourceConfig[] = [
  {
    key: 'languages',
    title: 'Languages',
    description: 'Manage exam languages such as English or Arabic.',
    endpoint: '/languages',
    fields: [
      { key: 'name', label: 'Name', placeholder: 'English' },
      { key: 'description', label: 'Description', placeholder: 'English language exams' },
    ],
  },
  {
    key: 'categories',
    title: 'Categories',
    description: 'Group exams by business or learning domain.',
    endpoint: '/categories',
    fields: [{ key: 'title', label: 'Title', placeholder: 'Programming' }],
  },
  {
    key: 'examTypes',
    title: 'Exam Types',
    description: 'Define exam classifications such as Final Exam or Quiz.',
    endpoint: '/exam-types',
    fields: [
      { key: 'name', label: 'Name', placeholder: 'Final Exam' },
      { key: 'description', label: 'Description', placeholder: 'Final course assessment' },
    ],
  },
  {
    key: 'questionTypes',
    title: 'Question Types',
    description: 'Define question behavior such as MCQ, True/False, text, or upload.',
    endpoint: '/question-types',
    fields: [
      { key: 'type', label: 'Type', placeholder: 'True/False' },
      { key: 'hint', label: 'Hint', placeholder: 'Auto graded by selected field' },
      { key: 'description', label: 'Description', placeholder: 'Multiple choice question' },
    ],
  },
];
