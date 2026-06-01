import { BaseEntity } from '@/common/base/base.entity';
import { QuestionFileZodType } from '@/modules/question-file/zod/question-file.zod';

export class QuestionFileEntity extends BaseEntity {
  questionId: number;

  path: string;

  constructor(data: QuestionFileZodType) {
    super();
    Object.assign(this, data);
  }
}
