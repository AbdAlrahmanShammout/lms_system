import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateQuestionTypeServiceInput,
  UpdateQuestionTypeServiceInput,
} from '@/modules/question-type/defs/question-type-service.defs';
import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';
import { QuestionTypeRepository } from '@/modules/question-type/repository/question-type.repository';

@Injectable()
export class QuestionTypeService {
  constructor(private readonly questionTypeRepository: QuestionTypeRepository) {}

  async createQuestionType(input: CreateQuestionTypeServiceInput): Promise<QuestionTypeEntity> {
    return this.questionTypeRepository.create(input);
  }

  async findQuestionTypes(): Promise<QuestionTypeEntity[]> {
    return this.questionTypeRepository.findAll();
  }

  async findQuestionTypeById(id: number): Promise<QuestionTypeEntity> {
    const result = await this.questionTypeRepository.findById(id);
    if (!result) {
      throw new NotFoundException('QuestionType not found');
    }
    return result;
  }

  async updateQuestionType(input: UpdateQuestionTypeServiceInput): Promise<QuestionTypeEntity> {
    await this.findQuestionTypeById(input.id);
    return this.questionTypeRepository.update(input);
  }

  async deleteQuestionType(id: number): Promise<void> {
    await this.findQuestionTypeById(id);
    await this.questionTypeRepository.delete(id);
  }
}
