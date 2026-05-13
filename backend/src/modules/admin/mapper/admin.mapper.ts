import type { Admin, User } from '@prisma/client';

import { AdminAccountSummary } from '@/modules/admin/defs/admin-account-summary.defs';
import { AdminEntity } from '@/modules/admin/entity/admin.entity';

type AdminAccountSelect = Pick<User, 'id' | 'name' | 'email' | 'url' | 'role'>;

type AdminPrismaRow = Admin & {
  account?: AdminAccountSelect | null;
};

export class AdminMapper {
  static toEntity(schema: AdminPrismaRow): AdminEntity {
    const base = {
      id: schema.id,
      accountId: schema.accountId,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    };
    if (!schema.account) {
      return new AdminEntity(base);
    }
    const account: AdminAccountSummary = {
      id: schema.account.id,
      name: schema.account.name,
      email: schema.account.email,
      url: schema.account.url,
      role: schema.account.role,
    };
    return new AdminEntity({ ...base, account });
  }
}
