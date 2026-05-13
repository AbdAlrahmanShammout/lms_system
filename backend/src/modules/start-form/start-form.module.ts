import { Module } from '@nestjs/common';

import { StartFormController } from '@/modules/start-form/start-form.controller';
import { StartFormService } from '@/modules/start-form/start-form.service';
import { StartFormPrismaRepository } from '@/modules/start-form/repository/start-form-prisma.repository';
import { StartFormRepository } from '@/modules/start-form/repository/start-form.repository';

@Module({
  controllers: [StartFormController],
  providers: [
    StartFormPrismaRepository,
    {
      provide: StartFormRepository,
      useClass: StartFormPrismaRepository,
    },
    StartFormService,
  ],
  exports: [StartFormService, StartFormRepository],
})
export class StartFormModule {}
