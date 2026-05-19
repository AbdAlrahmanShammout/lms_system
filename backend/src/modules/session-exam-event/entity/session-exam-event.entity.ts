import { BaseEntity } from '@/common/base/base.entity';
import { SessionExamEventZodType } from '@/modules/session-exam-event/zod/session-exam-event.zod';

export class SessionExamEventEntity extends BaseEntity {
  sessionId: number;

  examEventId: number;

  constructor(data: SessionExamEventZodType) {
    super();
    Object.assign(this, data);
  }
}
