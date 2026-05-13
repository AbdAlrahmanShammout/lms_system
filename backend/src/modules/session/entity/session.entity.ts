import { BaseEntity } from '@/common/base/base.entity';
import { SessionZodType } from '@/modules/session/zod/session.zod';

export class SessionEntity extends BaseEntity {
  courseId: number | null;

  title: string | null;

  date: Date | null;

  startTime: Date | null;

  endTime: Date | null;

  actualTime: Date | null;

  url: string | null;

  sessionNumber: number | null;

  constructor(data: SessionZodType) {
    super();
    Object.assign(this, data);
  }
}
