import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamEventEntity } from '@/modules/exam-event/entity/exam-event.entity';

export class ExamEventResponse extends BaseModelResponseDto {
  @ApiProperty()
  examId: number;

  @ApiProperty()
  examInstanceId: number;

  @ApiProperty()
  startDate: Date;

  @ApiProperty()
  endDate: Date;

  constructor(data: ExamEventEntity) {
    super(data);
    this.examId = data.examId;
    this.examInstanceId = data.examInstanceId;
    this.startDate = data.startDate;
    this.endDate = data.endDate;
  }
}
