import { Module } from '@nestjs/common';

import { EndFormController } from '@/modules/end-form/end-form.controller';
import { EndFormService } from '@/modules/end-form/end-form.service';
import { EndFormPrismaRepository } from '@/modules/end-form/repository/end-form-prisma.repository';
import { EndFormRepository } from '@/modules/end-form/repository/end-form.repository';

@Module({
  controllers: [EndFormController],
  providers: [
    EndFormPrismaRepository,
    {
      provide: EndFormRepository,
      useClass: EndFormPrismaRepository,
    },
    EndFormService,
  ],
  exports: [EndFormService, EndFormRepository],
})
export class EndFormModule {}
