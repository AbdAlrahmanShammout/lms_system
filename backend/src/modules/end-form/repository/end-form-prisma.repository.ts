import { Injectable } from '@nestjs/common';

import {
  CreateEndFormRepoInput,
  UpdateEndFormRepoInput,
} from '@/modules/end-form/defs/end-form-repository.defs';
import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';
import { EndFormMapper } from '@/modules/end-form/mapper/end-form.mapper';
import { EndFormRepository } from '@/modules/end-form/repository/end-form.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class EndFormPrismaRepository implements EndFormRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateEndFormRepoInput): Promise<EndFormEntity> {
    const result = await this.prismaService.endForm.create({
      data: {
        examInstanceId: input.examInstanceId,
        title: input.title,
        subTitle: input.subTitle,
        description: input.description,
        showConfiguration: input.showConfiguration,
        showCondition: input.showCondition,
        image: input.image,
      },
    });
    return EndFormMapper.toEntity(result);
  }

  async findAll(): Promise<EndFormEntity[]> {
    const results = await this.prismaService.endForm.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => EndFormMapper.toEntity(result));
  }

  async findById(id: number): Promise<EndFormEntity | null> {
    const result = await this.prismaService.endForm.findUnique({
      where: { id },
    });
    return result ? EndFormMapper.toEntity(result) : null;
  }

  async update(input: UpdateEndFormRepoInput): Promise<EndFormEntity> {
    const result = await this.prismaService.endForm.update({
      where: { id: input.id },
      data: {
        examInstanceId: input.examInstanceId,
        title: input.title,
        subTitle: input.subTitle,
        description: input.description,
        showConfiguration: input.showConfiguration,
        showCondition: input.showCondition,
        image: input.image,
      },
    });
    return EndFormMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.endForm.delete({
      where: { id },
    });
  }
}
