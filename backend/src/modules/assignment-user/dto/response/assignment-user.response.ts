import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';

export class AssignmentUserResponse extends BaseModelResponseDto {
  @ApiProperty()
  examEventId: number;

  @ApiProperty()
  traineeId: number;

  @ApiProperty()
  startTime: Date;

  @ApiProperty()
  endTime: Date;

  @ApiProperty()
  correctAnswersCount: number;

  @ApiProperty()
  wrongAnswersCount: number;

  @ApiProperty()
  grade: number;

  @ApiProperty()
  status: string;

  constructor(data: AssignmentUserEntity) {
    super(data);
    this.examEventId = data.examEventId;
    this.traineeId = data.traineeId;
    this.startTime = data.startTime;
    this.endTime = data.endTime;
    this.correctAnswersCount = data.correctAnswersCount;
    this.wrongAnswersCount = data.wrongAnswersCount;
    this.grade = data.grade;
    this.status = data.status;
  }
}
