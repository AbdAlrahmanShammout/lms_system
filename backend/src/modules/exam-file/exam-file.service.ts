import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateExamFileServiceInput } from '@/modules/exam-file/defs/exam-file-service.defs';
import { ExamFileEntity } from '@/modules/exam-file/entity/exam-file.entity';
import { ExamFileRepository } from '@/modules/exam-file/repository/exam-file.repository';

@Injectable()
export class ExamFileService {
  constructor(private readonly examFileRepository: ExamFileRepository) {}

  async createExamFile(input: CreateExamFileServiceInput): Promise<ExamFileEntity> {
    return this.examFileRepository.create(input);
  }

  async findExamFiles(): Promise<ExamFileEntity[]> {
    return this.examFileRepository.findAll();
  }

  async findExamFileById(id: number): Promise<ExamFileEntity> {
    const result = await this.examFileRepository.findById(id);
    if (!result) {
      throw new NotFoundException('ExamFile not found');
    }
    return result;
  }

  async deleteExamFile(id: number): Promise<void> {
    await this.findExamFileById(id);
    await this.examFileRepository.delete(id);
  }
}
