import { BaseEntity } from '@/common/base/base.entity';

export class AssignmentUserEntity extends BaseEntity {
  examEventId: number | null;

  traineeId: number | null;

  startTime: Date | null;

  endTime: Date | null;

  correctAnswersCount: number | null;

  wrongAnswersCount: number | null;

  grade: number | null;

  status: string | null;

  constructor(data: AssignmentUserEntity) {
    super();
    Object.assign(this, data);
  }
}
