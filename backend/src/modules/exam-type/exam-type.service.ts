import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateExamTypeServiceInput,
  UpdateExamTypeServiceInput,
} from '@/modules/exam-type/defs/exam-type-service.defs';
import { ExamTypeEntity } from '@/modules/exam-type/entity/exam-type.entity';
import { ExamTypeRepository } from '@/modules/exam-type/repository/exam-type.repository';

@Injectable()
export class ExamTypeService {
  constructor(private readonly examTypeRepository: ExamTypeRepository) {}

  async createExamType(input: CreateExamTypeServiceInput): Promise<ExamTypeEntity> {
    return this.examTypeRepository.create(input);
  }

  async findExamTypes(): Promise<ExamTypeEntity[]> {
    return this.examTypeRepository.findAll();
  }

  async findExamTypeById(id: number): Promise<ExamTypeEntity> {
    const result = await this.examTypeRepository.findById(id);
    if (!result) {
      throw new NotFoundException('ExamType not found');
    }
    return result;
  }

  async updateExamType(input: UpdateExamTypeServiceInput): Promise<ExamTypeEntity> {
    await this.findExamTypeById(input.id);
    return this.examTypeRepository.update(input);
  }

  async deleteExamType(id: number): Promise<void> {
    await this.findExamTypeById(id);
    await this.examTypeRepository.delete(id);
  }
}
