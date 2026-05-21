import { AssignmentUser } from '@prisma/client';

import { AssignmentUserEntity } from '@/modules/assignment-user/entity/assignment-user.entity';

export class AssignmentUserMapper {
  static toEntity(schema: AssignmentUser): AssignmentUserEntity {
    return new AssignmentUserEntity({
      id: schema.id,
      examEventId: schema.examEventId,
      traineeId: schema.traineeId,
      startTime: schema.startTime,
      endTime: schema.endTime,
      correctAnswersCount: schema.correctAnswersCount,
      wrongAnswersCount: schema.wrongAnswersCount,
      grade: Number(schema.grade),
      status: schema.status,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
