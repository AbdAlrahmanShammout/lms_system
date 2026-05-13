import { BaseEntity } from '@/common/base/base.entity';
import { ExamTypeZodType } from '@/modules/exam-type/zod/exam-type.zod';

export class ExamTypeEntity extends BaseEntity {
  name: string | null;

  description: string | null;

  constructor(data: ExamTypeZodType) {
    super();
    Object.assign(this, data);
  }
}
