import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';

export class AssignmentUserResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  examEventId: number | null;

  @ApiProperty({ required: false })
  traineeId: number | null;

  @ApiProperty({ required: false })
  startTime: Date | null;

  @ApiProperty({ required: false })
  endTime: Date | null;

  @ApiProperty({ required: false })
  correctAnswersCount: number | null;

  @ApiProperty({ required: false })
  wrongAnswersCount: number | null;

  @ApiProperty({ required: false })
  grade: number | null;

  @ApiProperty({ required: false })
  status: string | null;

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
