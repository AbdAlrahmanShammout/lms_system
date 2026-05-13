import { Session } from '@prisma/client';

import { SessionEntity } from '@/modules/session/entity/session.entity';

export class SessionMapper {
  static toEntity(schema: Session): SessionEntity {
    return new SessionEntity({
      id: schema.id,
      courseId: schema.courseId,
      title: schema.title,
      date: schema.date,
      startTime: schema.startTime,
      endTime: schema.endTime,
      actualTime: schema.actualTime,
      url: schema.url,
      sessionNumber: schema.sessionNumber,
      createdAt: null,
      updatedAt: null,
    });
  }
}
