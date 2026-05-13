import { BaseEntity } from '@/common/base/base.entity';
import { ExamFileZodType } from '@/modules/exam-file/zod/exam-file.zod';

export class ExamFileEntity extends BaseEntity {
  examId: number | null;

  path: string | null;

  constructor(data: ExamFileZodType) {
    super();
    Object.assign(this, data);
  }
}
