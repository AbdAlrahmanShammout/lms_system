import { Category } from '@prisma/client';

import { CategoryEntity } from '@/modules/category/entity/category.entity';

export class CategoryMapper {
  static toEntity(schema: Category): CategoryEntity {
    return new CategoryEntity({
      id: schema.id,
      title: schema.title,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    });
  }
}
