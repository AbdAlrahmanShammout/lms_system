import { Injectable } from '@nestjs/common';

import { CreateExamFileRepoInput } from '@/modules/exam-file/defs/exam-file-repository.defs';
import { ExamFileEntity } from '@/modules/exam-file/entity/exam-file.entity';
import { ExamFileMapper } from '@/modules/exam-file/mapper/exam-file.mapper';
import { ExamFileRepository } from '@/modules/exam-file/repository/exam-file.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class ExamFilePrismaRepository implements ExamFileRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateExamFileRepoInput): Promise<ExamFileEntity> {
    const result = await this.prismaService.examFile.create({
      data: {
        examId: input.examId,
        path: input.path,
      },
    });
    return ExamFileMapper.toEntity(result);
  }

  async findAll(): Promise<ExamFileEntity[]> {
    const results = await this.prismaService.examFile.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => ExamFileMapper.toEntity(result));
  }

  async findById(id: number): Promise<ExamFileEntity | null> {
    const result = await this.prismaService.examFile.findUnique({ where: { id } });
    return result ? ExamFileMapper.toEntity(result) : null;
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.examFile.delete({ where: { id } });
  }
}
