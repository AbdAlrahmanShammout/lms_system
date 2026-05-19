import { ExamStatus } from '@prisma/client';

export type CreateExamRepoInput = {
  code: string;
  ownerId: number;
  title: string;
  subTitle?: string;
  image?: string;
  gradePercentage: number;
  languageId: number;
  status: ExamStatus;
  numberOfQuestions: number;
  categoryId: number;
  examTypeId: number;
  examTime: number;
  showCorrection?: boolean;
};

export type UpdateExamRepoInput = {
  id: number;
  code?: string;
  ownerId?: number;
  title?: string;
  subTitle?: string;
  image?: string;
  gradePercentage?: number;
  languageId?: number;
  status?: ExamStatus;
  numberOfQuestions?: number;
  categoryId?: number;
  examTypeId?: number;
  examTime?: number;
  showCorrection?: boolean;
};
