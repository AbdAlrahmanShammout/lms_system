import { Module } from '@nestjs/common';

import { AssignmentUserModule } from '@/modules/assignment-user/assignment-user.module';
import { AnswerController } from '@/modules/answer/answer.controller';
import { AnswerService } from '@/modules/answer/answer.service';
import { StorageModule } from '@/providers/storage/storage.module';

@Module({
  imports: [AssignmentUserModule, StorageModule],
  controllers: [AnswerController],
  providers: [AnswerService],
  exports: [AnswerService],
})
export class AnswerModule {}
