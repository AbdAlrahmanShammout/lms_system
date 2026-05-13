import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';

export class SessionExamEventResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  sessionId: number | null;

  @ApiProperty({ required: false })
  examEventId: number | null;

  constructor(data: SessionExamEventEntity) {
    super(data);
    this.sessionId = data.sessionId;
    this.examEventId = data.examEventId;
  }
}
