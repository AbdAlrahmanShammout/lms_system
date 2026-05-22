import { Injectable } from '@nestjs/common';

import {
  CreateAdminRepoInput,
  UpdateAdminRepoInput,
} from '@/modules/admin/defs/admin-repository.defs';
import { AdminEntity } from '@/modules/admin/entity/admin.entity';
import { AdminMapper } from '@/modules/admin/mapper/admin.mapper';
import { AdminRepository } from '@/modules/admin/repository/admin.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

const adminAccountSelect = {
  id: true,
  name: true,
  email: true,
  url: true,
  role: true,
} as const;

@Injectable()
export class AdminPrismaRepository implements AdminRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateAdminRepoInput): Promise<AdminEntity> {
    const result = await this.prismaService.admin.create({
      data: input,
      include: { account: { select: adminAccountSelect } },
    });
    return AdminMapper.toEntity(result);
  }

  async findAll(): Promise<AdminEntity[]> {
    const results = await this.prismaService.admin.findMany({
      orderBy: { id: 'asc' },
      include: {
        account: { select: adminAccountSelect },
      },
    });
    return results.map((result) => AdminMapper.toEntity(result));
  }

  async findById(id: number): Promise<AdminEntity | null> {
    const result = await this.prismaService.admin.findUnique({
      where: { id },
      include: {
        account: { select: adminAccountSelect },
      },
    });
    return result ? AdminMapper.toEntity(result) : null;
  }

  async findByAccountId(accountId: number): Promise<AdminEntity | null> {
    const result = await this.prismaService.admin.findUnique({
      where: { accountId },
      include: { account: { select: adminAccountSelect } },
    });
    return result ? AdminMapper.toEntity(result) : null;
  }

  async update(input: UpdateAdminRepoInput): Promise<AdminEntity> {
    const result = await this.prismaService.admin.update({
      where: { id: input.id },
      data: { accountId: input.accountId },
      include: { account: { select: adminAccountSelect } },
    });
    return AdminMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.admin.delete({ where: { id } });
  }
}
