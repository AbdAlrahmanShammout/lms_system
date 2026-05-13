import { Injectable } from '@nestjs/common';

import { CreateQuestionFileRepoInput } from '@/modules/question-file/defs/question-file-repository.defs';
import { QuestionFileEntity } from '@/modules/question-file/entity/question-file.entity';
import { QuestionFileMapper } from '@/modules/question-file/mapper/question-file.mapper';
import { QuestionFileRepository } from '@/modules/question-file/repository/question-file.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class QuestionFilePrismaRepository implements QuestionFileRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateQuestionFileRepoInput): Promise<QuestionFileEntity> {
    const result = await this.prismaService.questionFile.create({
      data: {
        questionId: input.questionId,
        path: input.path,
      },
    });
    return QuestionFileMapper.toEntity(result);
  }

  async findAll(): Promise<QuestionFileEntity[]> {
    const results = await this.prismaService.questionFile.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => QuestionFileMapper.toEntity(result));
  }

  async findById(id: number): Promise<QuestionFileEntity | null> {
    const result = await this.prismaService.questionFile.findUnique({ where: { id } });
    return result ? QuestionFileMapper.toEntity(result) : null;
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.questionFile.delete({ where: { id } });
  }
}
