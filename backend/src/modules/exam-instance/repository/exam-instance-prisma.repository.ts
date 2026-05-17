import { Injectable } from '@nestjs/common';

import {
  CreateExamInstanceRepoInput,
  UpdateExamInstanceRepoInput,
} from '@/modules/exam-instance/defs/exam-instance-repository.defs';
import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';
import { ExamInstanceMapper } from '@/modules/exam-instance/mapper/exam-instance.mapper';
import { ExamInstanceRepository } from '@/modules/exam-instance/repository/exam-instance.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class ExamInstancePrismaRepository implements ExamInstanceRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateExamInstanceRepoInput): Promise<ExamInstanceEntity> {
    const result = await this.prismaService.examInstance.create({
      data: {
        examId: input.examId,
        startFormId: input.startFormId,
        endFormId: input.endFormId,
        name: input.name,
        description: input.description,
      },
    });
    return ExamInstanceMapper.toEntity(result);
  }

  async findAll(): Promise<ExamInstanceEntity[]> {
    const results = await this.prismaService.examInstance.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => ExamInstanceMapper.toEntity(result));
  }

  async findById(id: number): Promise<ExamInstanceEntity | null> {
    const result = await this.prismaService.examInstance.findUnique({
      where: { id },
    });
    return result ? ExamInstanceMapper.toEntity(result) : null;
  }

  async update(input: UpdateExamInstanceRepoInput): Promise<ExamInstanceEntity> {
    const result = await this.prismaService.examInstance.update({
      where: { id: input.id },
      data: {
        examId: input.examId,
        startFormId: input.startFormId,
        endFormId: input.endFormId,
        name: input.name,
        description: input.description,
      },
    });
    return ExamInstanceMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.examInstance.delete({
      where: { id },
    });
  }
}
