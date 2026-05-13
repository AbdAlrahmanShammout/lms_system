import { Module } from '@nestjs/common';

import { GradingController } from '@/modules/grading/grading.controller';
import { GradingService } from '@/modules/grading/grading.service';

@Module({
  controllers: [GradingController],
  providers: [GradingService],
  exports: [GradingService],
})
export class GradingModule {}
