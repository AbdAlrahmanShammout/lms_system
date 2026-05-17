import { ExamInstance } from '@prisma/client';

import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';

export class ExamInstanceMapper {
  static toEntity(schema: ExamInstance): ExamInstanceEntity {
    return new ExamInstanceEntity({
      id: schema.id,
      examId: schema.examId,
      startFormId: schema.startFormId,
      endFormId: schema.endFormId,
      name: schema.name,
      description: schema.description,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
