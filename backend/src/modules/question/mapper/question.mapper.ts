import { Question } from '@prisma/client';

import { QuestionEntity } from '@/modules/question/entity/question.entity';

export class QuestionMapper {
  static toEntity(schema: Question): QuestionEntity {
    return new QuestionEntity({
      id: schema.id,
      examInstanceId: schema.examInstanceId,
      questionTypeId: schema.questionTypeId,
      questionText: schema.questionText,
      questionNumber: schema.questionNumber,
      correctAnswerGrade: schema.correctAnswerGrade ? Number(schema.correctAnswerGrade) : null,
      wrongAnswerGrade: schema.wrongAnswerGrade ? Number(schema.wrongAnswerGrade) : null,
      hint: schema.hint,
      showGrade: schema.showGrade,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
