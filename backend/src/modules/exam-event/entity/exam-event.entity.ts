import { BaseEntity } from '@/common/base/base.entity';
import { ExamEventZodType } from '@/modules/exam-event/zod/exam-event.zod';

export class ExamEventEntity extends BaseEntity {
  examId: number | null;

  examInstanceId: number | null;

  startDate: Date | null;

  endDate: Date | null;

  constructor(data: ExamEventZodType) {
    super();
    Object.assign(this, data);
  }
}
