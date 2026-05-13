import { Module } from '@nestjs/common';

import { QuestionFileController } from '@/modules/question-file/question-file.controller';
import { QuestionFileService } from '@/modules/question-file/question-file.service';
import { QuestionFilePrismaRepository } from '@/modules/question-file/repository/question-file-prisma.repository';
import { QuestionFileRepository } from '@/modules/question-file/repository/question-file.repository';
import { StorageModule } from '@/providers/storage/storage.module';

@Module({
  imports: [StorageModule],
  controllers: [QuestionFileController],
  providers: [
    QuestionFilePrismaRepository,
    {
      provide: QuestionFileRepository,
      useClass: QuestionFilePrismaRepository,
    },
    QuestionFileService,
  ],
  exports: [QuestionFileService, QuestionFileRepository],
})
export class QuestionFileModule {}
