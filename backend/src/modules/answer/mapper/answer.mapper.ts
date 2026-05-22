import { Answer } from '@prisma/client';

import { AnswerEntity } from '@/modules/answer/entity/answer.entity';

export class AnswerMapper {
  static toEntity(schema: Answer): AnswerEntity {
    return new AnswerEntity({
      id: schema.id,
      assignmentUserId: schema.assignmentUserId,
      questionId: schema.questionId,
      questionFieldId: AnswerMapper.getRequiredValue(schema.questionFieldId, 'questionFieldId'),
      dueGrade: Number(schema.dueGrade),
      filePath: AnswerMapper.getRequiredValue(schema.filePath, 'filePath'),
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }

  private static getRequiredValue<T>(value: T | null, fieldName: string): T {
    if (value === null) {
      throw new Error(`Answer.${fieldName} is required by the Prisma schema`);
    }
    return value;
  }
}
