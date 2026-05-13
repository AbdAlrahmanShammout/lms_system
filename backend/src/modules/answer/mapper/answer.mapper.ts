import { Answer } from '@prisma/client';

import { AnswerEntity } from '@/modules/answer/entity/answer.entity';

export class AnswerMapper {
  static toEntity(schema: Answer): AnswerEntity {
    return new AnswerEntity({
      id: schema.id,
      assignmentUserId: schema.assignmentUserId,
      questionId: schema.questionId,
      questionFieldId: schema.questionFieldId,
      dueGrade: schema.dueGrade ? Number(schema.dueGrade) : null,
      filePath: schema.filePath,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
