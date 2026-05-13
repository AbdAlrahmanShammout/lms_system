import { BaseEntity } from '@/common/base/base.entity';
import { QuestionFieldZodType } from '@/modules/question-field/zod/question-field.zod';

export class QuestionFieldEntity extends BaseEntity {
  questionId: number | null;

  field: string | null;

  isCorrect: boolean | null;

  constructor(data: QuestionFieldZodType) {
    super();
    Object.assign(this, data);
  }
}
