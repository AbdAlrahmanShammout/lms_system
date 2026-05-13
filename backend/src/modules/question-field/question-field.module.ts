import { Module } from '@nestjs/common';

import { QuestionFieldController } from '@/modules/question-field/question-field.controller';
import { QuestionFieldService } from '@/modules/question-field/question-field.service';
import { QuestionFieldPrismaRepository } from '@/modules/question-field/repository/question-field-prisma.repository';
import { QuestionFieldRepository } from '@/modules/question-field/repository/question-field.repository';

@Module({
  controllers: [QuestionFieldController],
  providers: [
    QuestionFieldPrismaRepository,
    {
      provide: QuestionFieldRepository,
      useClass: QuestionFieldPrismaRepository,
    },
    QuestionFieldService,
  ],
  exports: [QuestionFieldService, QuestionFieldRepository],
})
export class QuestionFieldModule {}
