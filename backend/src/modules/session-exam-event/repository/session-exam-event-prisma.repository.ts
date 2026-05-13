import { Injectable } from '@nestjs/common';

import {
  CreateSessionExamEventRepoInput,
  UpdateSessionExamEventRepoInput,
} from '@/modules/session-exam-event/defs/session-exam-event-repository.defs';
import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';
import { SessionExamEventMapper } from '@/modules/session-exam-event/mapper/session-exam-event.mapper';
import { SessionExamEventRepository } from '@/modules/session-exam-event/repository/session-exam-event.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class SessionExamEventPrismaRepository implements SessionExamEventRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateSessionExamEventRepoInput): Promise<SessionExamEventEntity> {
    const result = await this.prismaService.sessionExamEvent.create({
      data: {
        sessionId: input.sessionId,
        examEventId: input.examEventId,
      },
    });
    return SessionExamEventMapper.toEntity(result);
  }

  async findAll(): Promise<SessionExamEventEntity[]> {
    const results = await this.prismaService.sessionExamEvent.findMany({
      orderBy: [{ sessionId: 'asc' }, { examEventId: 'asc' }, { id: 'asc' }],
    });
    return results.map((result) => SessionExamEventMapper.toEntity(result));
  }

  async findById(id: number): Promise<SessionExamEventEntity | null> {
    const result = await this.prismaService.sessionExamEvent.findUnique({ where: { id } });
    return result ? SessionExamEventMapper.toEntity(result) : null;
  }

  async update(input: UpdateSessionExamEventRepoInput): Promise<SessionExamEventEntity> {
    const result = await this.prismaService.sessionExamEvent.update({
      where: { id: input.id },
      data: {
        sessionId: input.sessionId,
        examEventId: input.examEventId,
      },
    });
    return SessionExamEventMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.sessionExamEvent.delete({ where: { id } });
  }
}
