import { Injectable } from '@nestjs/common';

import {
  CreateExamTypeRepoInput,
  UpdateExamTypeRepoInput,
} from '@/modules/exam-type/defs/exam-type-repository.defs';
import { ExamTypeEntity } from '@/modules/exam-type/entity/exam-type.entity';
import { ExamTypeMapper } from '@/modules/exam-type/mapper/exam-type.mapper';
import { ExamTypeRepository } from '@/modules/exam-type/repository/exam-type.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class ExamTypePrismaRepository implements ExamTypeRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateExamTypeRepoInput): Promise<ExamTypeEntity> {
    const result = await this.prismaService.examType.create({
      data: {
        name: input.name,
        description: input.description,
      },
    });
    return ExamTypeMapper.toEntity(result);
  }

  async findAll(): Promise<ExamTypeEntity[]> {
    const results = await this.prismaService.examType.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => ExamTypeMapper.toEntity(result));
  }

  async findById(id: number): Promise<ExamTypeEntity | null> {
    const result = await this.prismaService.examType.findUnique({
      where: { id },
    });
    return result ? ExamTypeMapper.toEntity(result) : null;
  }

  async update(input: UpdateExamTypeRepoInput): Promise<ExamTypeEntity> {
    const result = await this.prismaService.examType.update({
      where: { id: input.id },
      data: {
        name: input.name,
        description: input.description,
      },
    });
    return ExamTypeMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.examType.delete({
      where: { id },
    });
  }
}
