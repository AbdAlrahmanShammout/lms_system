import { Module } from '@nestjs/common';

import { ExamController } from '@/modules/exam/exam.controller';
import { ExamService } from '@/modules/exam/exam.service';
import { ExamPrismaRepository } from '@/modules/exam/repository/exam-prisma.repository';
import { ExamRepository } from '@/modules/exam/repository/exam.repository';

@Module({
  controllers: [ExamController],
  providers: [
    ExamPrismaRepository,
    {
      provide: ExamRepository,
      useClass: ExamPrismaRepository,
    },
    ExamService,
  ],
  exports: [ExamService, ExamRepository],
})
export class ExamModule {}
