import { BaseEntity } from '@/common/base/base.entity';

export class AssignmentUserEntity extends BaseEntity {
  examEventId: number;

  traineeId: number;

  startTime: Date;

  endTime: Date;

  correctAnswersCount: number;

  wrongAnswersCount: number;

  grade: number;

  status: string;

  constructor(data: AssignmentUserEntity) {
    super();
    Object.assign(this, data);
  }
}
