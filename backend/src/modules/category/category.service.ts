import { Injectable, NotFoundException } from '@nestjs/common';

import {
  CreateCategoryServiceInput,
  UpdateCategoryServiceInput,
} from '@/modules/category/defs/category-service.defs';
import { CategoryEntity } from '@/modules/category/entity/category.entity';
import { CategoryRepository } from '@/modules/category/repository/category.repository';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async createCategory(input: CreateCategoryServiceInput): Promise<CategoryEntity> {
    return this.categoryRepository.create(input);
  }

  async findCategorys(): Promise<CategoryEntity[]> {
    return this.categoryRepository.findAll();
  }

  async findCategoryById(id: number): Promise<CategoryEntity> {
    const result = await this.categoryRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Category not found');
    }
    return result;
  }

  async updateCategory(input: UpdateCategoryServiceInput): Promise<CategoryEntity> {
    await this.findCategoryById(input.id);
    return this.categoryRepository.update(input);
  }

  async deleteCategory(id: number): Promise<void> {
    await this.findCategoryById(id);
    await this.categoryRepository.delete(id);
  }
}
