import { Injectable } from '@nestjs/common';

import {
  CreateSessionRepoInput,
  UpdateSessionRepoInput,
} from '@/modules/session/defs/session-repository.defs';
import { SessionEntity } from '@/modules/session/entity/session.entity';
import { SessionMapper } from '@/modules/session/mapper/session.mapper';
import { SessionRepository } from '@/modules/session/repository/session.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class SessionPrismaRepository implements SessionRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateSessionRepoInput): Promise<SessionEntity> {
    const result = await this.prismaService.session.create({
      data: {
        courseId: input.courseId,
        title: input.title,
        date: input.date,
        startTime: input.startTime,
        endTime: input.endTime,
        actualTime: input.actualTime,
        url: input.url,
        sessionNumber: input.sessionNumber,
      },
    });
    return SessionMapper.toEntity(result);
  }

  async findAll(): Promise<SessionEntity[]> {
    const results = await this.prismaService.session.findMany({
      orderBy: [{ date: 'asc' }, { sessionNumber: 'asc' }, { id: 'asc' }],
    });
    return results.map((result) => SessionMapper.toEntity(result));
  }

  async findById(id: number): Promise<SessionEntity | null> {
    const result = await this.prismaService.session.findUnique({ where: { id } });
    return result ? SessionMapper.toEntity(result) : null;
  }

  async update(input: UpdateSessionRepoInput): Promise<SessionEntity> {
    const result = await this.prismaService.session.update({
      where: { id: input.id },
      data: {
        courseId: input.courseId,
        title: input.title,
        date: input.date,
        startTime: input.startTime,
        endTime: input.endTime,
        actualTime: input.actualTime,
        url: input.url,
        sessionNumber: input.sessionNumber,
      },
    });
    return SessionMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.session.delete({ where: { id } });
  }
}
