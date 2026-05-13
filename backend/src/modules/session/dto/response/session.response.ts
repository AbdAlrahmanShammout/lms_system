import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { SessionEntity } from '@/modules/session/entity/session.entity';

export class SessionResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  courseId: number | null;

  @ApiProperty({ required: false })
  title: string | null;

  @ApiProperty({ required: false })
  date: Date | null;

  @ApiProperty({ required: false })
  startTime: Date | null;

  @ApiProperty({ required: false })
  endTime: Date | null;

  @ApiProperty({ required: false })
  actualTime: Date | null;

  @ApiProperty({ required: false })
  url: string | null;

  @ApiProperty({ required: false })
  sessionNumber: number | null;

  constructor(data: SessionEntity) {
    super(data);
    this.courseId = data.courseId;
    this.title = data.title;
    this.date = data.date;
    this.startTime = data.startTime;
    this.endTime = data.endTime;
    this.actualTime = data.actualTime;
    this.url = data.url;
    this.sessionNumber = data.sessionNumber;
  }
}
