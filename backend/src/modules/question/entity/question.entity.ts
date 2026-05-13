import { BaseEntity } from '@/common/base/base.entity';
import { QuestionZodType } from '@/modules/question/zod/question.zod';

export class QuestionEntity extends BaseEntity {
  examInstanceId: number | null;

  questionTypeId: number | null;

  questionText: string | null;

  questionNumber: number | null;

  correctAnswerGrade: number | null;

  wrongAnswerGrade: number | null;

  hint: string | null;

  showGrade: boolean | null;

  constructor(data: QuestionZodType) {
    super();
    Object.assign(this, data);
  }
}
