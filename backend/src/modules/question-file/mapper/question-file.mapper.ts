import { QuestionFile } from '@prisma/client';

import { QuestionFileEntity } from '@/modules/question-file/entity/question-file.entity';

export class QuestionFileMapper {
  static toEntity(schema: QuestionFile): QuestionFileEntity {
    return new QuestionFileEntity({
      id: schema.id,
      questionId: schema.questionId,
      path: schema.path,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
