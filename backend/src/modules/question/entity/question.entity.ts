import { BaseEntity } from '@/common/base/base.entity';
import { QuestionZodType } from '@/modules/question/zod/question.zod';

export class QuestionEntity extends BaseEntity {
  examInstanceId: number;

  questionTypeId: number;

  questionText: string;

  questionNumber: number;

  correctAnswerGrade: number;

  wrongAnswerGrade: number;

  hint: string | null;

  showGrade: boolean;

  constructor(data: QuestionZodType) {
    super();
    Object.assign(this, data);
  }
}
