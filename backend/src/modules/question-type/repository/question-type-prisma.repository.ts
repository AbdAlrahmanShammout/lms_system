import { Injectable } from '@nestjs/common';

import {
  CreateQuestionTypeRepoInput,
  UpdateQuestionTypeRepoInput,
} from '@/modules/question-type/defs/question-type-repository.defs';
import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';
import { QuestionTypeMapper } from '@/modules/question-type/mapper/question-type.mapper';
import { QuestionTypeRepository } from '@/modules/question-type/repository/question-type.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class QuestionTypePrismaRepository implements QuestionTypeRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateQuestionTypeRepoInput): Promise<QuestionTypeEntity> {
    const result = await this.prismaService.questionType.create({
      data: {
        type: input.type,
        hint: input.hint,
        description: input.description,
      },
    });
    return QuestionTypeMapper.toEntity(result);
  }

  async findAll(): Promise<QuestionTypeEntity[]> {
    const results = await this.prismaService.questionType.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => QuestionTypeMapper.toEntity(result));
  }

  async findById(id: number): Promise<QuestionTypeEntity | null> {
    const result = await this.prismaService.questionType.findUnique({
      where: { id },
    });
    return result ? QuestionTypeMapper.toEntity(result) : null;
  }

  async update(input: UpdateQuestionTypeRepoInput): Promise<QuestionTypeEntity> {
    const result = await this.prismaService.questionType.update({
      where: { id: input.id },
      data: {
        type: input.type,
        hint: input.hint,
        description: input.description,
      },
    });
    return QuestionTypeMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.questionType.delete({
      where: { id },
    });
  }
}
