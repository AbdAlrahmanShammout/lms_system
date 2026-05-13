import { ExamFile } from '@prisma/client';

import { ExamFileEntity } from '@/modules/exam-file/entity/exam-file.entity';

export class ExamFileMapper {
  static toEntity(schema: ExamFile): ExamFileEntity {
    return new ExamFileEntity({
      id: schema.id,
      examId: schema.examId,
      path: schema.path,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
