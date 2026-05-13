import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateExamEventServiceInput,
  UpdateExamEventServiceInput,
} from '@/modules/exam-event/defs/exam-event-service.defs';
import { StudentOpenExamEventRow } from '@/modules/exam-event/defs/student-open-exam-event.defs';
import { ExamEventEntity } from '@/modules/exam-event/entity/exam-event.entity';
import { ExamEventRepository } from '@/modules/exam-event/repository/exam-event.repository';

@Injectable()
export class ExamEventService {
  constructor(private readonly examEventRepository: ExamEventRepository) {}

  async createExamEvent(input: CreateExamEventServiceInput): Promise<ExamEventEntity> {
    return this.examEventRepository.create(input);
  }

  async findExamEvents(): Promise<ExamEventEntity[]> {
    return this.examEventRepository.findAll();
  }

  async findExamEventById(id: number): Promise<ExamEventEntity> {
    const result = await this.examEventRepository.findById(id);
    if (!result) {
      throw new NotFoundException('ExamEvent not found');
    }
    return result;
  }

  async findOpenExamEvents(now: Date = new Date()): Promise<StudentOpenExamEventRow[]> {
    return this.examEventRepository.findOpenExamEventsWithExam(now);
  }

  async updateExamEvent(input: UpdateExamEventServiceInput): Promise<ExamEventEntity> {
    await this.findExamEventById(input.id);
    return this.examEventRepository.update(input);
  }

  async deleteExamEvent(id: number): Promise<void> {
    await this.findExamEventById(id);
    await this.examEventRepository.delete(id);
  }
}
