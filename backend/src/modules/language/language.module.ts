import { Module } from '@nestjs/common';

import { LanguageController } from '@/modules/language/language.controller';
import { LanguageService } from '@/modules/language/language.service';
import { LanguagePrismaRepository } from '@/modules/language/repository/language-prisma.repository';
import { LanguageRepository } from '@/modules/language/repository/language.repository';

@Module({
  controllers: [LanguageController],
  providers: [
    LanguagePrismaRepository,
    {
      provide: LanguageRepository,
      useClass: LanguagePrismaRepository,
    },
    LanguageService,
  ],
  exports: [LanguageService, LanguageRepository],
})
export class LanguageModule {}
