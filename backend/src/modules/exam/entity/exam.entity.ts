import { BaseEntity } from '@/common/base/base.entity';
import { ExamZodType } from '@/modules/exam/zod/exam.zod';

export class ExamEntity extends BaseEntity {
  code: string | null;

  ownerId: number | null;

  title: string | null;

  subTitle: string | null;

  image: string | null;

  gradePercentage: number | null;

  languageId: number | null;

  status: string | null;

  numberOfQuestions: number | null;

  categoryId: number | null;

  examTypeId: number | null;

  examTime: number | null;

  showCorrection: boolean | null;

  constructor(data: ExamZodType) {
    super();
    Object.assign(this, data);
  }
}
