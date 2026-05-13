import { Module } from '@nestjs/common';

import { ExamTypeController } from '@/modules/exam-type/exam-type.controller';
import { ExamTypeService } from '@/modules/exam-type/exam-type.service';
import { ExamTypePrismaRepository } from '@/modules/exam-type/repository/exam-type-prisma.repository';
import { ExamTypeRepository } from '@/modules/exam-type/repository/exam-type.repository';

@Module({
  controllers: [ExamTypeController],
  providers: [
    ExamTypePrismaRepository,
    {
      provide: ExamTypeRepository,
      useClass: ExamTypePrismaRepository,
    },
    ExamTypeService,
  ],
  exports: [ExamTypeService, ExamTypeRepository],
})
export class ExamTypeModule {}
