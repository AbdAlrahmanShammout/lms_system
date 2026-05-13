import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateSessionServiceInput,
  UpdateSessionServiceInput,
} from '@/modules/session/defs/session-service.defs';
import { SessionEntity } from '@/modules/session/entity/session.entity';
import { SessionRepository } from '@/modules/session/repository/session.repository';

@Injectable()
export class SessionService {
  constructor(private readonly sessionRepository: SessionRepository) {}

  async createSession(input: CreateSessionServiceInput): Promise<SessionEntity> {
    return this.sessionRepository.create(input);
  }

  async findSessions(): Promise<SessionEntity[]> {
    return this.sessionRepository.findAll();
  }

  async findSessionById(id: number): Promise<SessionEntity> {
    const result = await this.sessionRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Session not found');
    }
    return result;
  }

  async updateSession(input: UpdateSessionServiceInput): Promise<SessionEntity> {
    await this.findSessionById(input.id);
    return this.sessionRepository.update(input);
  }

  async deleteSession(id: number): Promise<void> {
    await this.findSessionById(id);
    await this.sessionRepository.delete(id);
  }
}
