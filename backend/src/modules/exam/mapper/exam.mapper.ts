import { Exam } from '@prisma/client';

import { ExamEntity } from '@/modules/exam/entity/exam.entity';

export class ExamMapper {
  static toEntity(schema: Exam): ExamEntity {
    return new ExamEntity({
      id: schema.id,
      code: schema.code,
      ownerId: schema.ownerId,
      title: schema.title,
      subTitle: schema.subTitle,
      image: schema.image,
      gradePercentage: schema.gradePercentage ? Number(schema.gradePercentage) : null,
      languageId: schema.languageId,
      status: schema.status,
      numberOfQuestions: schema.numberOfQuestions,
      categoryId: schema.categoryId,
      examTypeId: schema.examTypeId,
      examTime: schema.examTime,
      showCorrection: schema.showCorrection,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
