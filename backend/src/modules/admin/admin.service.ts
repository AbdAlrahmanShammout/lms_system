import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';

import {
  CreateAdminServiceInput,
  UpdateAdminServiceInput,
} from '@/modules/admin/defs/admin-service.defs';
import { AdminEntity } from '@/modules/admin/entity/admin.entity';
import { AdminRepository } from '@/modules/admin/repository/admin.repository';
import { UserRole } from '@/modules/user/enum/general.enum';
import { UserService } from '@/modules/user/user.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly adminRepository: AdminRepository,
    private readonly userService: UserService,
  ) {}

  async createAdmin(input: CreateAdminServiceInput): Promise<AdminEntity> {
    await this.assertValidAdminAccount(input.accountId);
    const existingAdmin = await this.adminRepository.findByAccountId(input.accountId);
    if (existingAdmin) {
      throw new ConflictException('Admin profile already exists for this account');
    }
    return this.adminRepository.create(input);
  }

  async findAdmins(): Promise<AdminEntity[]> {
    return this.adminRepository.findAll();
  }

  async findAdminById(id: number): Promise<AdminEntity> {
    const result = await this.adminRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Admin not found');
    }
    return result;
  }

  async updateAdmin(input: UpdateAdminServiceInput): Promise<AdminEntity> {
    await this.findAdminById(input.id);
    if (input.accountId !== undefined) {
      await this.assertValidAdminAccount(input.accountId);
    }
    return this.adminRepository.update(input);
  }

  async deleteAdmin(id: number): Promise<void> {
    await this.findAdminById(id);
    await this.adminRepository.delete(id);
  }

  private async assertValidAdminAccount(accountId: number): Promise<void> {
    const user = await this.userService.findUserById(accountId);
    if (!user) {
      throw new NotFoundException('User account not found');
    }
    if (user.role !== UserRole.SUPER_ADMIN) {
      throw new UnprocessableEntityException('Admin account must have super admin role');
    }
  }
}
