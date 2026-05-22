import { ExamInstance } from '@prisma/client';

import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';

export class ExamInstanceMapper {
  static toEntity(schema: ExamInstance): ExamInstanceEntity {
    return new ExamInstanceEntity({
      id: schema.id,
      examId: schema.examId,
      startFormId: ExamInstanceMapper.getRequiredValue(schema.startFormId, 'startFormId'),
      endFormId: ExamInstanceMapper.getRequiredValue(schema.endFormId, 'endFormId'),
      name: schema.name,
      description: schema.description,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }

  private static getRequiredValue<T>(value: T | null, fieldName: string): T {
    if (value === null) {
      throw new Error(`ExamInstance.${fieldName} is required by the Prisma schema`);
    }
    return value;
  }
}
