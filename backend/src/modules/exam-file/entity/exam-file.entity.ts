import { BaseEntity } from '@/common/base/base.entity';
import { ExamFileZodType } from '@/modules/exam-file/zod/exam-file.zod';

export class ExamFileEntity extends BaseEntity {
  examId: number;

  path: string;

  constructor(data: ExamFileZodType) {
    super();
    Object.assign(this, data);
  }
}
