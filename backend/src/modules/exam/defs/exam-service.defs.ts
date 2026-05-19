import { ExamStatus } from '@prisma/client';

export type CreateExamServiceInput = {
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

export type UpdateExamServiceInput = {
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
