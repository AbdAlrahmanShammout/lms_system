import { Injectable } from '@nestjs/common';

import {
  CreateStartFormRepoInput,
  UpdateStartFormRepoInput,
} from '@/modules/start-form/defs/start-form-repository.defs';
import { StartFormEntity } from '@/modules/start-form/entity/start-form.entity';
import { StartFormMapper } from '@/modules/start-form/mapper/start-form.mapper';
import { StartFormRepository } from '@/modules/start-form/repository/start-form.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class StartFormPrismaRepository implements StartFormRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateStartFormRepoInput): Promise<StartFormEntity> {
    const result = await this.prismaService.startForm.create({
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
    return StartFormMapper.toEntity(result);
  }

  async findAll(): Promise<StartFormEntity[]> {
    const results = await this.prismaService.startForm.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => StartFormMapper.toEntity(result));
  }

  async findById(id: number): Promise<StartFormEntity | null> {
    const result = await this.prismaService.startForm.findUnique({
      where: { id },
    });
    return result ? StartFormMapper.toEntity(result) : null;
  }

  async update(input: UpdateStartFormRepoInput): Promise<StartFormEntity> {
    const result = await this.prismaService.startForm.update({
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
    return StartFormMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.startForm.delete({
      where: { id },
    });
  }
}
