import { BaseEntity } from '@/common/base/base.entity';
import { AdminAccountSummary } from '@/modules/admin/defs/admin-account-summary.defs';
import { AdminZodType } from '@/modules/admin/zod/admin.zod';

export class AdminEntity extends BaseEntity {
  accountId: number;
  account?: AdminAccountSummary;

  constructor(data: AdminZodType & { account?: AdminAccountSummary }) {
    super();
    Object.assign(this, data);
  }
}
