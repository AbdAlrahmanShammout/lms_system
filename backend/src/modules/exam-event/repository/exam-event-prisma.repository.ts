import { Injectable } from '@nestjs/common';

import {
  CreateExamEventRepoInput,
  UpdateExamEventRepoInput,
} from '@/modules/exam-event/defs/exam-event-repository.defs';
import { StudentOpenExamEventRow } from '@/modules/exam-event/defs/student-open-exam-event.defs';
import { ExamEventEntity } from '@/modules/exam-event/entity/exam-event.entity';
import { ExamEventMapper } from '@/modules/exam-event/mapper/exam-event.mapper';
import { ExamEventRepository } from '@/modules/exam-event/repository/exam-event.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class ExamEventPrismaRepository implements ExamEventRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateExamEventRepoInput): Promise<ExamEventEntity> {
    const result = await this.prismaService.examEvent.create({
      data: {
        examId: input.examId,
        examInstanceId: input.examInstanceId,
        startDate: input.startDate,
        endDate: input.endDate,
      },
    });
    return ExamEventMapper.toEntity(result);
  }

  async findAll(): Promise<ExamEventEntity[]> {
    const results = await this.prismaService.examEvent.findMany({
      orderBy: [{ startDate: 'asc' }, { id: 'asc' }],
    });
    return results.map((result) => ExamEventMapper.toEntity(result));
  }

  async findById(id: number): Promise<ExamEventEntity | null> {
    const result = await this.prismaService.examEvent.findUnique({ where: { id } });
    return result ? ExamEventMapper.toEntity(result) : null;
  }

  async findOpenExamEventsWithExam(now: Date): Promise<StudentOpenExamEventRow[]> {
    const results = await this.prismaService.examEvent.findMany({
      where: {
        examInstanceId: { not: null },
        AND: [
          {
            OR: [{ startDate: null }, { startDate: { lte: now } }],
          },
          {
            OR: [{ endDate: null }, { endDate: { gte: now } }],
          },
        ],
      },
      orderBy: [{ startDate: 'asc' }, { id: 'asc' }],
      include: {
        exam: true,
      },
    });
    return results.map((row) => ({
      id: row.id,
      examId: row.examId,
      examInstanceId: row.examInstanceId,
      startDate: row.startDate,
      endDate: row.endDate,
      examTitle: row.exam?.title ?? null,
      examCode: row.exam?.code ?? null,
    }));
  }

  async update(input: UpdateExamEventRepoInput): Promise<ExamEventEntity> {
    const result = await this.prismaService.examEvent.update({
      where: { id: input.id },
      data: {
        examId: input.examId,
        examInstanceId: input.examInstanceId,
        startDate: input.startDate,
        endDate: input.endDate,
      },
    });
    return ExamEventMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.examEvent.delete({ where: { id } });
  }
}
