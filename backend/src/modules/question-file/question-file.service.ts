import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateQuestionFileServiceInput } from '@/modules/question-file/defs/question-file-service.defs';
import { QuestionFileEntity } from '@/modules/question-file/entity/question-file.entity';
import { QuestionFileRepository } from '@/modules/question-file/repository/question-file.repository';

@Injectable()
export class QuestionFileService {
  constructor(private readonly questionFileRepository: QuestionFileRepository) {}

  async createQuestionFile(input: CreateQuestionFileServiceInput): Promise<QuestionFileEntity> {
    return this.questionFileRepository.create(input);
  }

  async findQuestionFiles(): Promise<QuestionFileEntity[]> {
    return this.questionFileRepository.findAll();
  }

  async findQuestionFileById(id: number): Promise<QuestionFileEntity> {
    const result = await this.questionFileRepository.findById(id);
    if (!result) {
      throw new NotFoundException('QuestionFile not found');
    }
    return result;
  }

  async deleteQuestionFile(id: number): Promise<void> {
    await this.findQuestionFileById(id);
    await this.questionFileRepository.delete(id);
  }
}
