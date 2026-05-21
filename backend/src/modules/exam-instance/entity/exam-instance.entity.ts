import { BaseEntity } from '@/common/base/base.entity';
import { ExamInstanceZodType } from '@/modules/exam-instance/zod/exam-instance.zod';

export class ExamInstanceEntity extends BaseEntity {
  examId: number;

  startFormId: number;

  endFormId: number;

  name: string;

  description: string | null;

  constructor(data: ExamInstanceZodType) {
    super();
    Object.assign(this, data);
  }
}
