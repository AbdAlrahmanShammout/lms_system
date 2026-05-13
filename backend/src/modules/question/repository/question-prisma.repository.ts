import { Injectable } from '@nestjs/common';

import {
  CreateQuestionRepoInput,
  UpdateQuestionRepoInput,
} from '@/modules/question/defs/question-repository.defs';
import { QuestionEntity } from '@/modules/question/entity/question.entity';
import { QuestionMapper } from '@/modules/question/mapper/question.mapper';
import { QuestionRepository } from '@/modules/question/repository/question.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class QuestionPrismaRepository implements QuestionRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateQuestionRepoInput): Promise<QuestionEntity> {
    const result = await this.prismaService.question.create({
      data: {
        examInstanceId: input.examInstanceId,
        questionTypeId: input.questionTypeId,
        questionText: input.questionText,
        questionNumber: input.questionNumber,
        correctAnswerGrade: input.correctAnswerGrade,
        wrongAnswerGrade: input.wrongAnswerGrade,
        hint: input.hint,
        showGrade: input.showGrade,
      },
    });
    return QuestionMapper.toEntity(result);
  }

  async findAll(): Promise<QuestionEntity[]> {
    const results = await this.prismaService.question.findMany({
      orderBy: [{ examInstanceId: 'asc' }, { questionNumber: 'asc' }, { id: 'asc' }],
    });
    return results.map((result) => QuestionMapper.toEntity(result));
  }

  async findById(id: number): Promise<QuestionEntity | null> {
    const result = await this.prismaService.question.findUnique({
      where: { id },
    });
    return result ? QuestionMapper.toEntity(result) : null;
  }

  async update(input: UpdateQuestionRepoInput): Promise<QuestionEntity> {
    const result = await this.prismaService.question.update({
      where: { id: input.id },
      data: {
        examInstanceId: input.examInstanceId,
        questionTypeId: input.questionTypeId,
        questionText: input.questionText,
        questionNumber: input.questionNumber,
        correctAnswerGrade: input.correctAnswerGrade,
        wrongAnswerGrade: input.wrongAnswerGrade,
        hint: input.hint,
        showGrade: input.showGrade,
      },
    });
    return QuestionMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.question.delete({ where: { id } });
  }
}
