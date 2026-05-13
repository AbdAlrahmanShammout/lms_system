import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateExamServiceInput,
  UpdateExamServiceInput,
} from '@/modules/exam/defs/exam-service.defs';
import { ExamEntity } from '@/modules/exam/entity/exam.entity';
import { ExamRepository } from '@/modules/exam/repository/exam.repository';

@Injectable()
export class ExamService {
  constructor(private readonly examRepository: ExamRepository) {}

  async createExam(input: CreateExamServiceInput): Promise<ExamEntity> {
    return this.examRepository.create(input);
  }

  async findExams(): Promise<ExamEntity[]> {
    return this.examRepository.findAll();
  }

  async findExamById(id: number): Promise<ExamEntity> {
    const result = await this.examRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Exam not found');
    }
    return result;
  }

  async updateExam(input: UpdateExamServiceInput): Promise<ExamEntity> {
    await this.findExamById(input.id);
    return this.examRepository.update(input);
  }

  async deleteExam(id: number): Promise<void> {
    await this.findExamById(id);
    await this.examRepository.delete(id);
  }
}
