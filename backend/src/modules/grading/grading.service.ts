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
      (answer) => answer.questionField?.isCorrect === true,
    ).length;
    const wrongAnswersCount = assignment.answers.filter(
      (answer) => answer.questionField?.isCorrect === false,
    ).length;
    const grade = assignment.answers.reduce(
      (totalGrade, answer) => totalGrade + Number(answer.dueGrade ?? 0),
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
        const correctFields = answer.questionId
          ? await this.prismaService.questionField.findMany({
              where: { questionId: answer.questionId, isCorrect: true },
              orderBy: { id: 'asc' },
            })
          : [];
        return {
          answerId: answer.id,
          questionId: answer.questionId,
          questionText: answer.question?.questionText ?? null,
          selectedQuestionFieldId: answer.questionFieldId,
          selectedField: answer.questionField?.field ?? null,
          isSelectedFieldCorrect: answer.questionField?.isCorrect ?? null,
          correctFields: correctFields.map((field) => ({
            id: field.id,
            field: field.field,
            isCorrect: field.isCorrect,
          })),
          dueGrade: answer.dueGrade ? Number(answer.dueGrade) : null,
          filePath: answer.filePath,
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
}
