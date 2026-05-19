import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';

export class SessionExamEventResponse extends BaseModelResponseDto {
  @ApiProperty()
  sessionId: number;

  @ApiProperty()
  examEventId: number;

  constructor(data: SessionExamEventEntity) {
    super(data);
    this.sessionId = data.sessionId;
    this.examEventId = data.examEventId;
  }
}
