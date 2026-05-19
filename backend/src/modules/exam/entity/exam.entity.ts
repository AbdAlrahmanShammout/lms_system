import { ExamStatus } from '@prisma/client';

import { BaseEntity } from '@/common/base/base.entity';
import { ExamZodType } from '@/modules/exam/zod/exam.zod';

export class ExamEntity extends BaseEntity {
  code: string;

  ownerId: number;

  title: string;

  subTitle: string | null;

  image: string | null;

  gradePercentage: number;

  languageId: number;

  status: ExamStatus;

  numberOfQuestions: number;

  categoryId: number;

  examTypeId: number;

  examTime: number;

  showCorrection: boolean;

  constructor(data: ExamZodType) {
    super();
    Object.assign(this, data);
  }
}
