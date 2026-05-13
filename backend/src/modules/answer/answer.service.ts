import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { AssignmentUserService } from '@/modules/assignment-user/assignment-user.service';
import { AnswerEntity } from '@/modules/answer/entity/answer.entity';
import { AnswerMapper } from '@/modules/answer/mapper/answer.mapper';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

export type SubmitFieldAnswerInput = {
  assignmentUserId: number;
  questionId: number;
  questionFieldId: number;
  traineeId: number;
};

export type SubmitFileAnswerInput = {
  assignmentUserId: number;
  questionId: number;
  filePath: string;
  traineeId: number;
};

@Injectable()
export class AnswerService {
  constructor(
    private readonly assignmentUserService: AssignmentUserService,
    private readonly prismaService: PrismaService,
  ) {}

  async submitFieldAnswer(input: SubmitFieldAnswerInput): Promise<AnswerEntity> {
    await this.assignmentUserService.assertCanSubmit(input.assignmentUserId, input.traineeId);
    const question = await this.prismaService.question.findUnique({
      where: { id: input.questionId },
    });
    if (!question) {
      throw new NotFoundException('Question not found');
    }
    const questionField = await this.prismaService.questionField.findUnique({
      where: { id: input.questionFieldId },
    });
    if (!questionField || questionField.questionId !== input.questionId) {
      throw new BadRequestException('Question field does not belong to the selected question');
    }
    const dueGrade = questionField.isCorrect
      ? question.correctAnswerGrade
      : question.wrongAnswerGrade;
    await this.deletePreviousAnswer(input.assignmentUserId, input.questionId);
    const result = await this.prismaService.answer.create({
      data: {
        assignmentUserId: input.assignmentUserId,
        questionId: input.questionId,
        questionFieldId: input.questionFieldId,
        dueGrade,
      },
    });
    return AnswerMapper.toEntity(result);
  }

  async submitFileAnswer(input: SubmitFileAnswerInput): Promise<AnswerEntity> {
    await this.assignmentUserService.assertCanSubmit(input.assignmentUserId, input.traineeId);
    const question = await this.prismaService.question.findUnique({
      where: { id: input.questionId },
    });
    if (!question) {
      throw new NotFoundException('Question not found');
    }
    await this.deletePreviousAnswer(input.assignmentUserId, input.questionId);
    const result = await this.prismaService.answer.create({
      data: {
        assignmentUserId: input.assignmentUserId,
        questionId: input.questionId,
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
}
