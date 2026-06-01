import { BaseEntity } from '@/common/base/base.entity';
import { UserRole } from '@/modules/user/enum/general.enum';
import { UserZodType } from '@/modules/user/zod/user.zod';

export class UserEntity extends BaseEntity {
  url: string | null;

  name: string;

  email: string;

  role: UserRole;

  lastLoginAt: Date | null;

  passwordHash: string;

  constructor(data: UserZodType) {
    super();
    Object.assign(this, data);
  }
}
