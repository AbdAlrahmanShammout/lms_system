import { Module } from '@nestjs/common';

import { SessionExamEventController } from '@/modules/session-exam-event/session-exam-event.controller';
import { SessionExamEventService } from '@/modules/session-exam-event/session-exam-event.service';
import { SessionExamEventPrismaRepository } from '@/modules/session-exam-event/repository/session-exam-event-prisma.repository';
import { SessionExamEventRepository } from '@/modules/session-exam-event/repository/session-exam-event.repository';

@Module({
  controllers: [SessionExamEventController],
  providers: [
    SessionExamEventPrismaRepository,
    {
      provide: SessionExamEventRepository,
      useClass: SessionExamEventPrismaRepository,
    },
    SessionExamEventService,
  ],
  exports: [SessionExamEventService, SessionExamEventRepository],
})
export class SessionExamEventModule {}
