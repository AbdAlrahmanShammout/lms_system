import { QuestionType } from '@prisma/client';

import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';

export class QuestionTypeMapper {
  static toEntity(schema: QuestionType): QuestionTypeEntity {
    return new QuestionTypeEntity({
      id: schema.id,
      type: schema.type,
      hint: schema.hint,
      description: schema.description,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
