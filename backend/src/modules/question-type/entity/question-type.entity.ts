import { BaseEntity } from '@/common/base/base.entity';
import { QuestionTypeZodType } from '@/modules/question-type/zod/question-type.zod';

export class QuestionTypeEntity extends BaseEntity {
  type: string | null;

  hint: string | null;

  description: string | null;

  constructor(data: QuestionTypeZodType) {
    super();
    Object.assign(this, data);
  }
}
