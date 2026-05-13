import { Module } from '@nestjs/common';

import { ExamEventController } from '@/modules/exam-event/exam-event.controller';
import { ExamEventService } from '@/modules/exam-event/exam-event.service';
import { ExamEventPrismaRepository } from '@/modules/exam-event/repository/exam-event-prisma.repository';
import { ExamEventRepository } from '@/modules/exam-event/repository/exam-event.repository';

@Module({
  controllers: [ExamEventController],
  providers: [
    ExamEventPrismaRepository,
    {
      provide: ExamEventRepository,
      useClass: ExamEventPrismaRepository,
    },
    ExamEventService,
  ],
  exports: [ExamEventService, ExamEventRepository],
})
export class ExamEventModule {}
