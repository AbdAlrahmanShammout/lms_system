import {
  CreateCategoryRepoInput,
  UpdateCategoryRepoInput,
} from '@/modules/category/defs/category-repository.defs';
import { CategoryEntity } from '@/modules/category/entity/category.entity';

export abstract class CategoryRepository {
  abstract create(input: CreateCategoryRepoInput): Promise<CategoryEntity>;

  abstract findAll(): Promise<CategoryEntity[]>;

  abstract findById(id: number): Promise<CategoryEntity | null>;

  abstract update(input: UpdateCategoryRepoInput): Promise<CategoryEntity>;

  abstract delete(id: number): Promise<void>;
}
