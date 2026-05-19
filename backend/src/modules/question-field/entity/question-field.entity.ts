import { BaseEntity } from '@/common/base/base.entity';
import { QuestionFieldZodType } from '@/modules/question-field/zod/question-field.zod';

export class QuestionFieldEntity extends BaseEntity {
  questionId: number;

  field: string;

  isCorrect: boolean;

  constructor(data: QuestionFieldZodType) {
    super();
    Object.assign(this, data);
  }
}
