import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';

import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';
import { AssignmentUserMapper } from '@/modules/assignment-user/mapper/assignment-user.mapper';
import { CorrectionAnswer } from '@/modules/grading/defs/correction.defs';
import { UserEntity } from '@/modules/user/entity/user.entity';
import { UserRole } from '@/modules/user/enum/general.enum';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class GradingService {
  constructor(private readonly prismaService: PrismaService) {}

  async calculateAssignmentGrade(assignmentUserId: number): Promise<AssignmentUserEntity> {
    const assignment = await this.prismaService.assignmentUser.findUnique({
      where: { id: assignmentUserId },
      include: {
        answers: {
          include: {
            questionField: true,
          },
        },
      },
    });
    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }
    const correctAnswersCount = assignment.answers.filter(
      (answer) => this.getRequiredValue(answer.questionField, 'Answer.questionField').isCorrect,
    ).length;
    const wrongAnswersCount = assignment.answers.filter(
      (answer) => !this.getRequiredValue(answer.questionField, 'Answer.questionField').isCorrect,
    ).length;
    const grade = assignment.answers.reduce(
      (totalGrade, answer) => totalGrade + Number(answer.dueGrade),
      0,
    );
    const result = await this.prismaService.assignmentUser.update({
      where: { id: assignmentUserId },
      data: {
        correctAnswersCount,
        wrongAnswersCount,
        grade,
      },
    });

    return AssignmentUserMapper.toEntity(result);
  }

  async findAssignmentResult(
    assignmentUserId: number,
    user: UserEntity,
  ): Promise<AssignmentUserEntity> {
    const assignment = await this.findAssignmentForAccess(assignmentUserId, user);
    return AssignmentUserMapper.toEntity(assignment);
  }

  async findCorrection(assignmentUserId: number, user: UserEntity): Promise<CorrectionAnswer[]> {
    const assignment = await this.findAssignmentForAccess(assignmentUserId, user);
    if (assignment.examEvent?.exam?.showCorrection !== true && user.role !== UserRole.SUPER_ADMIN) {
      throw new ForbiddenException('Correction is not visible for this exam');
    }
    const answers = await this.prismaService.answer.findMany({
      where: { assignmentUserId },
      include: {
        question: true,
        questionField: true,
      },
      orderBy: { id: 'asc' },
    });
    return Promise.all(
      answers.map(async (answer): Promise<CorrectionAnswer> => {
        const questionField = this.getRequiredValue(answer.questionField, 'Answer.questionField');
        const correctFields = await this.prismaService.questionField.findMany({
          where: { questionId: answer.questionId, isCorrect: true },
          orderBy: { id: 'asc' },
        });
        return {
          answerId: answer.id,
          questionId: answer.questionId,
          questionText: answer.question.questionText,
          selectedQuestionFieldId: this.getRequiredValue(
            answer.questionFieldId,
            'Answer.questionFieldId',
          ),
          selectedField: questionField.field,
          isSelectedFieldCorrect: questionField.isCorrect,
          correctFields: correctFields.map((field) => ({
            id: field.id,
            field: field.field,
            isCorrect: field.isCorrect,
          })),
          dueGrade: Number(answer.dueGrade),
          filePath: this.getRequiredValue(answer.filePath, 'Answer.filePath'),
        };
      }),
    );
  }

  private async findAssignmentForAccess(assignmentUserId: number, user: UserEntity) {
    const assignment = await this.prismaService.assignmentUser.findUnique({
      where: { id: assignmentUserId },
      include: {
        examEvent: {
          include: {
            exam: true,
          },
        },
      },
    });

    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }
    if (user.role === UserRole.STUDENT && assignment.traineeId !== user.id) {
      throw new ForbiddenException('You cannot access this assignment');
    }
    return assignment;
  }

  private getRequiredValue<T>(value: T | null, fieldName: string): T {
    if (value === null) {
      throw new Error(`${fieldName} is required by the Prisma schema`);
    }
    return value;
  }
}
