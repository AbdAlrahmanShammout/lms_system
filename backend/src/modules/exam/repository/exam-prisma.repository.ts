import { Injectable } from '@nestjs/common';

import { CreateExamRepoInput, UpdateExamRepoInput } from '@/modules/exam/defs/exam-repository.defs';
import { ExamEntity } from '@/modules/exam/entity/exam.entity';
import { ExamMapper } from '@/modules/exam/mapper/exam.mapper';
import { ExamRepository } from '@/modules/exam/repository/exam.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class ExamPrismaRepository implements ExamRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateExamRepoInput): Promise<ExamEntity> {
    const result = await this.prismaService.exam.create({
      data: {
        code: input.code,
        ownerId: input.ownerId,
        title: input.title,
        subTitle: input.subTitle,
        image: input.image,
        gradePercentage: input.gradePercentage,
        languageId: input.languageId,
        status: input.status,
        numberOfQuestions: input.numberOfQuestions,
        categoryId: input.categoryId,
        examTypeId: input.examTypeId,
        examTime: input.examTime,
        showCorrection: input.showCorrection,
      },
    });
    return ExamMapper.toEntity(result);
  }

  async findAll(): Promise<ExamEntity[]> {
    const results = await this.prismaService.exam.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => ExamMapper.toEntity(result));
  }

  async findById(id: number): Promise<ExamEntity | null> {
    const result = await this.prismaService.exam.findUnique({
      where: { id },
    });
    return result ? ExamMapper.toEntity(result) : null;
  }

  async update(input: UpdateExamRepoInput): Promise<ExamEntity> {
    const result = await this.prismaService.exam.update({
      where: { id: input.id },
      data: {
        code: input.code,
        ownerId: input.ownerId,
        title: input.title,
        subTitle: input.subTitle,
        image: input.image,
        gradePercentage: input.gradePercentage,
        languageId: input.languageId,
        status: input.status,
        numberOfQuestions: input.numberOfQuestions,
        categoryId: input.categoryId,
        examTypeId: input.examTypeId,
        examTime: input.examTime,
        showCorrection: input.showCorrection,
      },
    });
    return ExamMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.exam.delete({
      where: { id },
    });
  }
}
