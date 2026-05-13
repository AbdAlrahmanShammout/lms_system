import { Module } from '@nestjs/common';

import { SessionController } from '@/modules/session/session.controller';
import { SessionService } from '@/modules/session/session.service';
import { SessionPrismaRepository } from '@/modules/session/repository/session-prisma.repository';
import { SessionRepository } from '@/modules/session/repository/session.repository';

@Module({
  controllers: [SessionController],
  providers: [
    SessionPrismaRepository,
    {
      provide: SessionRepository,
      useClass: SessionPrismaRepository,
    },
    SessionService,
  ],
  exports: [SessionService, SessionRepository],
})
export class SessionModule {}
