import { Injectable } from '@nestjs/common';

import {
  CreateQuestionFieldRepoInput,
  UpdateQuestionFieldRepoInput,
} from '@/modules/question-field/defs/question-field-repository.defs';
import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';
import { QuestionFieldMapper } from '@/modules/question-field/mapper/question-field.mapper';
import { QuestionFieldRepository } from '@/modules/question-field/repository/question-field.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class QuestionFieldPrismaRepository implements QuestionFieldRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateQuestionFieldRepoInput): Promise<QuestionFieldEntity> {
    const result = await this.prismaService.questionField.create({
      data: {
        questionId: input.questionId,
        field: input.field,
        isCorrect: input.isCorrect,
      },
    });
    return QuestionFieldMapper.toEntity(result);
  }

  async findAll(): Promise<QuestionFieldEntity[]> {
    const results = await this.prismaService.questionField.findMany({
      orderBy: [{ questionId: 'asc' }, { id: 'asc' }],
    });
    return results.map((result) => QuestionFieldMapper.toEntity(result));
  }

  async findById(id: number): Promise<QuestionFieldEntity | null> {
    const result = await this.prismaService.questionField.findUnique({
      where: { id },
    });
    return result ? QuestionFieldMapper.toEntity(result) : null;
  }

  async update(input: UpdateQuestionFieldRepoInput): Promise<QuestionFieldEntity> {
    const result = await this.prismaService.questionField.update({
      where: { id: input.id },
      data: {
        questionId: input.questionId,
        field: input.field,
        isCorrect: input.isCorrect,
      },
    });
    return QuestionFieldMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.questionField.delete({ where: { id } });
  }
}
