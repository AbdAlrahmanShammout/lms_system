import { Module } from '@nestjs/common';

import { ExamInstanceController } from '@/modules/exam-instance/exam-instance.controller';
import { ExamInstanceService } from '@/modules/exam-instance/exam-instance.service';
import { ExamInstancePrismaRepository } from '@/modules/exam-instance/repository/exam-instance-prisma.repository';
import { ExamInstanceRepository } from '@/modules/exam-instance/repository/exam-instance.repository';

@Module({
  controllers: [ExamInstanceController],
  providers: [
    ExamInstancePrismaRepository,
    {
      provide: ExamInstanceRepository,
      useClass: ExamInstancePrismaRepository,
    },
    ExamInstanceService,
  ],
  exports: [ExamInstanceService, ExamInstanceRepository],
})
export class ExamInstanceModule {}
