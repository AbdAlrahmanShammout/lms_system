import { QuestionField } from '@prisma/client';

import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';

export class QuestionFieldMapper {
  static toEntity(schema: QuestionField): QuestionFieldEntity {
    return new QuestionFieldEntity({
      id: schema.id,
      questionId: schema.questionId,
      field: schema.field,
      isCorrect: schema.isCorrect,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
