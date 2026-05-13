import { ExamType } from '@prisma/client';

import { ExamTypeEntity } from '@/modules/exam-type/entity/exam-type.entity';

export class ExamTypeMapper {
  static toEntity(schema: ExamType): ExamTypeEntity {
    return new ExamTypeEntity({
      id: schema.id,
      name: schema.name,
      description: schema.description,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
