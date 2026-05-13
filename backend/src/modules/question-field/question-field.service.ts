import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateQuestionFieldServiceInput,
  UpdateQuestionFieldServiceInput,
} from '@/modules/question-field/defs/question-field-service.defs';
import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';
import { QuestionFieldRepository } from '@/modules/question-field/repository/question-field.repository';

@Injectable()
export class QuestionFieldService {
  constructor(private readonly questionFieldRepository: QuestionFieldRepository) {}

  async createQuestionField(input: CreateQuestionFieldServiceInput): Promise<QuestionFieldEntity> {
    return this.questionFieldRepository.create(input);
  }

  async findQuestionFields(): Promise<QuestionFieldEntity[]> {
    return this.questionFieldRepository.findAll();
  }

  async findQuestionFieldById(id: number): Promise<QuestionFieldEntity> {
    const result = await this.questionFieldRepository.findById(id);
    if (!result) {
      throw new NotFoundException('QuestionField not found');
    }
    return result;
  }

  async updateQuestionField(input: UpdateQuestionFieldServiceInput): Promise<QuestionFieldEntity> {
    await this.findQuestionFieldById(input.id);
    return this.questionFieldRepository.update(input);
  }

  async deleteQuestionField(id: number): Promise<void> {
    await this.findQuestionFieldById(id);
    await this.questionFieldRepository.delete(id);
  }
}
