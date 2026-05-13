import {
  CreateAdminRepoInput,
  UpdateAdminRepoInput,
} from '@/modules/admin/defs/admin-repository.defs';
import { AdminEntity } from '@/modules/admin/entity/admin.entity';

export abstract class AdminRepository {
  abstract create(input: CreateAdminRepoInput): Promise<AdminEntity>;

  abstract findAll(): Promise<AdminEntity[]>;

  abstract findById(id: number): Promise<AdminEntity | null>;

  abstract findByAccountId(accountId: number): Promise<AdminEntity | null>;

  abstract update(input: UpdateAdminRepoInput): Promise<AdminEntity>;

  abstract delete(id: number): Promise<void>;
}
