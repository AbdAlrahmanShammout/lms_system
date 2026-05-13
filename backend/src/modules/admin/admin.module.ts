import { Module } from '@nestjs/common';

import { AdminController } from '@/modules/admin/admin.controller';
import { AdminService } from '@/modules/admin/admin.service';
import { AdminPrismaRepository } from '@/modules/admin/repository/admin-prisma.repository';
import { AdminRepository } from '@/modules/admin/repository/admin.repository';
import { UserModule } from '@/modules/user/user.module';

@Module({
  imports: [UserModule],
  controllers: [AdminController],
  providers: [
    AdminPrismaRepository,
    {
      provide: AdminRepository,
      useClass: AdminPrismaRepository,
    },
    AdminService,
  ],
  exports: [AdminService, AdminRepository],
})
export class AdminModule {}
