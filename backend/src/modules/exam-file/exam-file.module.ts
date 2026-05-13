import { Module } from '@nestjs/common';

import { ExamFileController } from '@/modules/exam-file/exam-file.controller';
import { ExamFileService } from '@/modules/exam-file/exam-file.service';
import { ExamFilePrismaRepository } from '@/modules/exam-file/repository/exam-file-prisma.repository';
import { ExamFileRepository } from '@/modules/exam-file/repository/exam-file.repository';
import { StorageModule } from '@/providers/storage/storage.module';

@Module({
  imports: [StorageModule],
  controllers: [ExamFileController],
  providers: [
    ExamFilePrismaRepository,
    {
      provide: ExamFileRepository,
      useClass: ExamFilePrismaRepository,
    },
    ExamFileService,
  ],
  exports: [ExamFileService, ExamFileRepository],
})
export class ExamFileModule {}
