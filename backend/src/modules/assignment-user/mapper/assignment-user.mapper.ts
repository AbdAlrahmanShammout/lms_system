import { AssignmentUser } from '@prisma/client';

import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';

export class AssignmentUserMapper {
  static toEntity(schema: AssignmentUser): AssignmentUserEntity {
    return new AssignmentUserEntity({
      id: schema.id,
      examEventId: schema.examEventId,
      traineeId: schema.traineeId,
      startTime: schema.startTime,
      endTime: AssignmentUserMapper.getRequiredValue(schema.endTime, 'endTime'),
      correctAnswersCount: schema.correctAnswersCount,
      wrongAnswersCount: schema.wrongAnswersCount,
      grade: Number(schema.grade),
      status: schema.status,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }

  private static getRequiredValue<T>(value: T | null, fieldName: string): T {
    if (value === null) {
      throw new Error(`AssignmentUser.${fieldName} is required by the Prisma schema`);
    }
    return value;
  }
}
