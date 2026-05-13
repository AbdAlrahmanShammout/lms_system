import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateExamInstanceServiceInput,
  UpdateExamInstanceServiceInput,
} from '@/modules/exam-instance/defs/exam-instance-service.defs';
import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';
import { ExamInstanceRepository } from '@/modules/exam-instance/repository/exam-instance.repository';

@Injectable()
export class ExamInstanceService {
  constructor(private readonly examInstanceRepository: ExamInstanceRepository) {}

  async createExamInstance(input: CreateExamInstanceServiceInput): Promise<ExamInstanceEntity> {
    return this.examInstanceRepository.create(input);
  }

  async findExamInstances(): Promise<ExamInstanceEntity[]> {
    return this.examInstanceRepository.findAll();
  }

  async findExamInstanceById(id: number): Promise<ExamInstanceEntity> {
    const result = await this.examInstanceRepository.findById(id);
    if (!result) {
      throw new NotFoundException('ExamInstance not found');
    }
    return result;
  }

  async updateExamInstance(input: UpdateExamInstanceServiceInput): Promise<ExamInstanceEntity> {
    await this.findExamInstanceById(input.id);
    return this.examInstanceRepository.update(input);
  }

  async deleteExamInstance(id: number): Promise<void> {
    await this.findExamInstanceById(id);
    await this.examInstanceRepository.delete(id);
  }
}
