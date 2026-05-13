import { Module } from '@nestjs/common';

import { QuestionTypeController } from '@/modules/question-type/question-type.controller';
import { QuestionTypeService } from '@/modules/question-type/question-type.service';
import { QuestionTypePrismaRepository } from '@/modules/question-type/repository/question-type-prisma.repository';
import { QuestionTypeRepository } from '@/modules/question-type/repository/question-type.repository';

@Module({
  controllers: [QuestionTypeController],
  providers: [
    QuestionTypePrismaRepository,
    {
      provide: QuestionTypeRepository,
      useClass: QuestionTypePrismaRepository,
    },
    QuestionTypeService,
  ],
  exports: [QuestionTypeService, QuestionTypeRepository],
})
export class QuestionTypeModule {}
