import { Module } from '@nestjs/common';

import { CategoryController } from '@/modules/category/category.controller';
import { CategoryService } from '@/modules/category/category.service';
import { CategoryPrismaRepository } from '@/modules/category/repository/category-prisma.repository';
import { CategoryRepository } from '@/modules/category/repository/category.repository';

@Module({
  controllers: [CategoryController],
  providers: [
    CategoryPrismaRepository,
    {
      provide: CategoryRepository,
      useClass: CategoryPrismaRepository,
    },
    CategoryService,
  ],
  exports: [CategoryService, CategoryRepository],
})
export class CategoryModule {}
