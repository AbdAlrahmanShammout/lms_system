import { Module } from '@nestjs/common';

import { AssignmentUserController } from '@/modules/assignment-user/assignment-user.controller';
import { AssignmentUserService } from '@/modules/assignment-user/assignment-user.service';

@Module({
  controllers: [AssignmentUserController],
  providers: [AssignmentUserService],
  exports: [AssignmentUserService],
})
export class AssignmentUserModule {}
