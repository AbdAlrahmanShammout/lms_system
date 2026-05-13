import { Module } from '@nestjs/common';

import { QuestionFieldModule } from '@/modules/question-field/question-field.module';
import { QuestionTypeModule } from '@/modules/question-type/question-type.module';
import { QuestionController } from '@/modules/question/question.controller';
import { QuestionService } from '@/modules/question/question.service';
import { QuestionPrismaRepository } from '@/modules/question/repository/question-prisma.repository';
import { QuestionRepository } from '@/modules/question/repository/question.repository';

@Module({
  imports: [QuestionFieldModule, QuestionTypeModule],
  controllers: [QuestionController],
  providers: [
    QuestionPrismaRepository,
    {
      provide: QuestionRepository,
      useClass: QuestionPrismaRepository,
    },
    QuestionService,
  ],
  exports: [QuestionService, QuestionRepository],
})
export class QuestionModule {}
