import { BaseEntity } from '@/common/base/base.entity';
import { ExamEventZodType } from '@/modules/exam-event/zod/exam-event.zod';

export class ExamEventEntity extends BaseEntity {
  examId: number;

  examInstanceId: number;

  startDate: Date;

  endDate: Date;

  constructor(data: ExamEventZodType) {
    super();
    Object.assign(this, data);
  }
}
