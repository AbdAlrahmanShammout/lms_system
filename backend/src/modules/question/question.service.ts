import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateQuestionServiceInput,
  UpdateQuestionServiceInput,
} from '@/modules/question/defs/question-service.defs';
import { QuestionEntity } from '@/modules/question/entity/question.entity';
import { QuestionRepository } from '@/modules/question/repository/question.repository';
import { QuestionFieldRepository } from '@/modules/question-field/repository/question-field.repository';
import { QUESTION_TYPE } from '@/modules/question-type/constants/question-type.constant';
import { QuestionTypeRepository } from '@/modules/question-type/repository/question-type.repository';

const TRUE_FALSE_TYPE_ALIASES = new Set<string>([
  QUESTION_TYPE.TRUE_FALSE.toLowerCase(),
  'true or false',
  'true_false',
]);

@Injectable()
export class QuestionService {
  constructor(
    private readonly questionRepository: QuestionRepository,
    private readonly questionFieldRepository: QuestionFieldRepository,
    private readonly questionTypeRepository: QuestionTypeRepository,
  ) {}

  async createQuestion(input: CreateQuestionServiceInput): Promise<QuestionEntity> {
    await this.assertTrueFalseInput(input);
    const result = await this.questionRepository.create(input);
    if (this.hasTrueFalseCorrectAnswer(input)) {
      await this.createTrueFalseFields(result.id, input.trueFalseCorrectAnswer);
    }
    return result;
  }

  async findQuestions(): Promise<QuestionEntity[]> {
    return this.questionRepository.findAll();
  }

  async findQuestionById(id: number): Promise<QuestionEntity> {
    const result = await this.questionRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Question not found');
    }
    return result;
  }

  async updateQuestion(input: UpdateQuestionServiceInput): Promise<QuestionEntity> {
    await this.findQuestionById(input.id);
    return this.questionRepository.update(input);
  }

  async deleteQuestion(id: number): Promise<void> {
    await this.findQuestionById(id);
    await this.questionRepository.delete(id);
  }

  private async assertTrueFalseInput(input: CreateQuestionServiceInput): Promise<void> {
    if (!input.questionTypeId) {
      return;
    }
    const questionType = await this.questionTypeRepository.findById(input.questionTypeId);
    if (!questionType) {
      throw new BadRequestException('Question type not found');
    }
    const isTrueFalseType = this.isTrueFalseType(questionType.type);
    const hasTrueFalseCorrectAnswer = this.hasTrueFalseCorrectAnswer(input);
    if (isTrueFalseType && !hasTrueFalseCorrectAnswer) {
      throw new BadRequestException('trueFalseCorrectAnswer is required for True/False questions');
    }
    if (!isTrueFalseType && hasTrueFalseCorrectAnswer) {
      throw new BadRequestException('trueFalseCorrectAnswer is only supported for True/False questions');
    }
  }

  private async createTrueFalseFields(questionId: number, correctAnswer: boolean): Promise<void> {
    await this.questionFieldRepository.create({
      questionId,
      field: 'True',
      isCorrect: correctAnswer === true,
    });
    await this.questionFieldRepository.create({
      questionId,
      field: 'False',
      isCorrect: correctAnswer === false,
    });
  }

  private isTrueFalseType(type: string | null): boolean {
    return type !== null && TRUE_FALSE_TYPE_ALIASES.has(type.trim().toLowerCase());
  }

  private hasTrueFalseCorrectAnswer(input: CreateQuestionServiceInput): input is CreateQuestionServiceInput & {
    trueFalseCorrectAnswer: boolean;
  } {
    return typeof input.trueFalseCorrectAnswer === 'boolean';
  }
}
