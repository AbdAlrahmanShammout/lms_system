import { ExamEvent } from '@prisma/client';

import { ExamEventEntity } from '@/modules/exam-event/entity/exam-event.entity';

export class ExamEventMapper {
  static toEntity(schema: ExamEvent): ExamEventEntity {
    return new ExamEventEntity({
      id: schema.id,
      examId: schema.examId,
      examInstanceId: schema.examInstanceId,
      startDate: schema.startDate,
      endDate: schema.endDate,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
