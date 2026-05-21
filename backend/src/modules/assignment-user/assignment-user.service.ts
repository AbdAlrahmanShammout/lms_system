import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';

import { AssignmentStatus } from '@/modules/assignment-user/constants/assignment-status.constant';
import { ExamPaperData } from '@/modules/assignment-user/defs/exam-paper.defs';
import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';
import { AssignmentUserMapper } from '@/modules/assignment-user/mapper/assignment-user.mapper';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

const MILLISECONDS_PER_MINUTE = 60_000;

@Injectable()
export class AssignmentUserService {
  constructor(private readonly prismaService: PrismaService) {}

  async startAssignment(examEventId: number, traineeId: number): Promise<AssignmentUserEntity> {
    const examEvent = await this.prismaService.examEvent.findUnique({
      where: { id: examEventId },
      include: { exam: true },
    });
    if (!examEvent) {
      throw new NotFoundException('Exam event not found');
    }
    this.assertEventIsOpen(examEvent.startDate, examEvent.endDate);
    const existingAssignment = await this.prismaService.assignmentUser.findFirst({
      where: { examEventId, traineeId },
      orderBy: { id: 'desc' },
    });
    if (existingAssignment) {
      return AssignmentUserMapper.toEntity(existingAssignment);
    }
    const startTime = new Date();
    const result = await this.prismaService.assignmentUser.create({
      data: {
        examEventId,
        traineeId,
        startTime,
        endTime: this.calculateAssignmentEndTime(startTime, examEvent.exam.examTime),
        correctAnswersCount: 0,
        wrongAnswersCount: 0,
        grade: 0,
        status: AssignmentStatus.IN_PROGRESS,
      },
    });
    return AssignmentUserMapper.toEntity(result);
  }

  async findAssignmentsByTrainee(traineeId: number): Promise<AssignmentUserEntity[]> {
    const results = await this.prismaService.assignmentUser.findMany({
      where: { traineeId },
      orderBy: { id: 'desc' },
    });
    return results.map((result) => AssignmentUserMapper.toEntity(result));
  }

  async findAssignmentForTrainee(id: number, traineeId: number): Promise<AssignmentUserEntity> {
    const result = await this.findRawAssignmentForTrainee(id, traineeId);
    return AssignmentUserMapper.toEntity(result);
  }

  async getExamPaperForTrainee(assignmentUserId: number, traineeId: number): Promise<ExamPaperData> {
    const assignment = await this.prismaService.assignmentUser.findFirst({
      where: { id: assignmentUserId, traineeId },
      include: {
        examEvent: {
          include: {
            exam: true,
            examInstance: true,
          },
        },
      },
    });
    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }
    const examInstanceId = assignment.examEvent?.examInstanceId;
    if (!examInstanceId) {
      throw new BadRequestException('Exam event is not linked to an exam instance');
    }
    const questions = await this.prismaService.question.findMany({
      where: { examInstanceId },
      orderBy: [{ questionNumber: 'asc' }, { id: 'asc' }],
      include: {
        fields: {
          orderBy: { id: 'asc' },
        },
      },
    });
    return {
      assignmentUserId: assignment.id,
      assignmentStatus: assignment.status,
      assignmentStartTime: assignment.startTime,
      examTitle: assignment.examEvent?.exam?.title ?? null,
      examTimeMinutes: assignment.examEvent?.exam?.examTime ?? null,
      examEventStartDate: assignment.examEvent?.startDate ?? null,
      examEventEndDate: assignment.examEvent?.endDate ?? null,
      questions: questions.map((question) => ({
        id: question.id,
        questionText: question.questionText,
        questionNumber: question.questionNumber,
        questionTypeId: question.questionTypeId,
        choices: question.fields.map((field) => ({
          id: field.id,
          choiceText: field.field,
        })),
      })),
    };
  }

  async submitAssignment(id: number, traineeId: number): Promise<AssignmentUserEntity> {
    await this.assertCanSubmit(id, traineeId);
    const result = await this.prismaService.assignmentUser.update({
      where: { id },
      data: {
        endTime: new Date(),
        status: AssignmentStatus.SUBMITTED,
      },
    });
    return AssignmentUserMapper.toEntity(result);
  }

  async assertCanSubmit(id: number, traineeId: number): Promise<void> {
    const assignment = await this.prismaService.assignmentUser.findFirst({
      where: { id, traineeId },
      include: { examEvent: { include: { exam: true } } },
    });
    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }
    if (assignment.status === AssignmentStatus.SUBMITTED) {
      throw new ForbiddenException('Assignment already submitted');
    }
    this.assertEventIsOpen(
      assignment.examEvent?.startDate ?? null,
      assignment.examEvent?.endDate ?? null,
    );
    if (!assignment.startTime || !assignment.examEvent?.exam?.examTime) {
      return;
    }
    const expiresAt = new Date(
      assignment.startTime.getTime() + assignment.examEvent.exam.examTime * MILLISECONDS_PER_MINUTE,
    );
    if (new Date() > expiresAt) {
      await this.prismaService.assignmentUser.update({
        where: { id },
        data: { status: AssignmentStatus.EXPIRED, endTime: expiresAt },
      });
      throw new ForbiddenException('Exam time has expired');
    }
  }

  private async findRawAssignmentForTrainee(id: number, traineeId: number) {
    const result = await this.prismaService.assignmentUser.findFirst({ where: { id, traineeId } });
    if (!result) {
      throw new NotFoundException('Assignment not found');
    }
    return result;
  }

  private assertEventIsOpen(startDate: Date | null, endDate: Date | null): void {
    const now = new Date();
    if (startDate && now < startDate) {
      throw new ForbiddenException('Exam event has not started');
    }
    if (endDate && now > endDate) {
      throw new ForbiddenException('Exam event has ended');
    }
  }

  private calculateAssignmentEndTime(startTime: Date, examTimeMinutes: number): Date {
    return new Date(startTime.getTime() + examTimeMinutes * MILLISECONDS_PER_MINUTE);
  }
}
