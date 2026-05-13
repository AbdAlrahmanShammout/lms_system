import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateSessionExamEventServiceInput,
  UpdateSessionExamEventServiceInput,
} from '@/modules/session-exam-event/defs/session-exam-event-service.defs';
import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';
import { SessionExamEventRepository } from '@/modules/session-exam-event/repository/session-exam-event.repository';

@Injectable()
export class SessionExamEventService {
  constructor(private readonly sessionExamEventRepository: SessionExamEventRepository) {}

  async createSessionExamEvent(
    input: CreateSessionExamEventServiceInput,
  ): Promise<SessionExamEventEntity> {
    return this.sessionExamEventRepository.create(input);
  }

  async findSessionExamEvents(): Promise<SessionExamEventEntity[]> {
    return this.sessionExamEventRepository.findAll();
  }

  async findSessionExamEventById(id: number): Promise<SessionExamEventEntity> {
    const result = await this.sessionExamEventRepository.findById(id);
    if (!result) {
      throw new NotFoundException('SessionExamEvent not found');
    }
    return result;
  }

  async updateSessionExamEvent(
    input: UpdateSessionExamEventServiceInput,
  ): Promise<SessionExamEventEntity> {
    await this.findSessionExamEventById(input.id);
    return this.sessionExamEventRepository.update(input);
  }

  async deleteSessionExamEvent(id: number): Promise<void> {
    await this.findSessionExamEventById(id);
    await this.sessionExamEventRepository.delete(id);
  }
}
