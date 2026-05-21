import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Question, QuestionField } from '@prisma/client';

import { AssignmentUserService } from '@/modules/assignment-user/assignment-user.service';
import { AnswerEntity } from '@/modules/answer/entity/answer.entity';
import { AnswerMapper } from '@/modules/answer/mapper/answer.mapper';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

const FIELD_ANSWER_FILE_PATH = '';

export type SubmitFieldAnswerInput = {
  assignmentUserId: number;
  questionId: number;
  questionFieldId: number;
  traineeId: number;
};

export type SubmitFileAnswerInput = {
  assignmentUserId: number;
  questionId: number;
  questionFieldId: number;
  filePath: string;
  traineeId: number;
};

type CalculateDueGradeInput = {
  question: Question;
  questionField: QuestionField;
};

@Injectable()
export class AnswerService {
  constructor(
    private readonly assignmentUserService: AssignmentUserService,
    private readonly prismaService: PrismaService,
  ) {}

  async submitFieldAnswer(input: SubmitFieldAnswerInput): Promise<AnswerEntity> {
    await this.assignmentUserService.assertCanSubmit(input.assignmentUserId, input.traineeId);
    const question = await this.findQuestion(input.questionId);
    const questionField = await this.findQuestionFieldForQuestion(
      input.questionFieldId,
      input.questionId,
    );
    const dueGrade = this.calculateDueGrade({ question, questionField });
    await this.deletePreviousAnswer(input.assignmentUserId, input.questionId);
    const result = await this.prismaService.answer.create({
      data: {
        assignmentUserId: input.assignmentUserId,
        questionId: input.questionId,
        questionFieldId: input.questionFieldId,
        dueGrade,
        filePath: FIELD_ANSWER_FILE_PATH,
      },
    });
    return AnswerMapper.toEntity(result);
  }

  async submitFileAnswer(input: SubmitFileAnswerInput): Promise<AnswerEntity> {
    await this.assignmentUserService.assertCanSubmit(input.assignmentUserId, input.traineeId);
    const question = await this.findQuestion(input.questionId);
    const questionField = await this.findQuestionFieldForQuestion(
      input.questionFieldId,
      input.questionId,
    );
    const dueGrade = this.calculateDueGrade({ question, questionField });
    await this.deletePreviousAnswer(input.assignmentUserId, input.questionId);
    const result = await this.prismaService.answer.create({
      data: {
        assignmentUserId: input.assignmentUserId,
        questionId: input.questionId,
        questionFieldId: input.questionFieldId,
        dueGrade,
        filePath: input.filePath,
      },
    });
    return AnswerMapper.toEntity(result);
  }

  async findAnswersForAssignment(
    assignmentUserId: number,
    traineeId: number,
  ): Promise<AnswerEntity[]> {
    await this.assignmentUserService.findAssignmentForTrainee(assignmentUserId, traineeId);
    const results = await this.prismaService.answer.findMany({
      where: { assignmentUserId },
      orderBy: { id: 'asc' },
    });
    return results.map((result) => AnswerMapper.toEntity(result));
  }

  private async deletePreviousAnswer(assignmentUserId: number, questionId: number): Promise<void> {
    await this.prismaService.answer.deleteMany({
      where: { assignmentUserId, questionId },
    });
  }

  private async findQuestion(questionId: number): Promise<Question> {
    const question = await this.prismaService.question.findUnique({
      where: { id: questionId },
    });
    if (!question) {
      throw new NotFoundException('Question not found');
    }
    return question;
  }

  private async findQuestionFieldForQuestion(
    questionFieldId: number,
    questionId: number,
  ): Promise<QuestionField> {
    const questionField = await this.prismaService.questionField.findUnique({
      where: { id: questionFieldId },
    });
    if (!questionField || questionField.questionId !== questionId) {
      throw new BadRequestException('Question field does not belong to the selected question');
    }
    return questionField;
  }

  private calculateDueGrade(input: CalculateDueGradeInput): number {
    return Number(
      input.questionField.isCorrect
        ? input.question.correctAnswerGrade
        : input.question.wrongAnswerGrade,
    );
  }
}
