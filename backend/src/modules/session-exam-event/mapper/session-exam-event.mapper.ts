import { SessionExamEvent } from '@prisma/client';

import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';

export class SessionExamEventMapper {
  static toEntity(schema: SessionExamEvent): SessionExamEventEntity {
    return new SessionExamEventEntity({
      id: schema.id,
      sessionId: schema.sessionId,
      examEventId: schema.examEventId,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
