import { Injectable } from '@nestjs/common';

import {
  CreateCategoryRepoInput,
  UpdateCategoryRepoInput,
} from '@/modules/category/defs/category-repository.defs';
import { CategoryEntity } from '@/modules/category/entity/category.entity';
import { CategoryMapper } from '@/modules/category/mapper/category.mapper';
import { CategoryRepository } from '@/modules/category/repository/category.repository';
import { PrismaService } from '@/providers/database/prisma/prisma-provider.service';

@Injectable()
export class CategoryPrismaRepository implements CategoryRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateCategoryRepoInput): Promise<CategoryEntity> {
    const result = await this.prismaService.category.create({
      data: {
        title: input.title,
      },
    });
    return CategoryMapper.toEntity(result);
  }

  async findAll(): Promise<CategoryEntity[]> {
    const results = await this.prismaService.category.findMany({
      orderBy: { id: 'asc' },
    });
    return results.map((result) => CategoryMapper.toEntity(result));
  }

  async findById(id: number): Promise<CategoryEntity | null> {
    const result = await this.prismaService.category.findUnique({
      where: { id },
    });
    return result ? CategoryMapper.toEntity(result) : null;
  }

  async update(input: UpdateCategoryRepoInput): Promise<CategoryEntity> {
    const result = await this.prismaService.category.update({
      where: { id: input.id },
      data: {
        title: input.title,
      },
    });
    return CategoryMapper.toEntity(result);
  }

  async delete(id: number): Promise<void> {
    await this.prismaService.category.delete({
      where: { id },
    });
  }
}
