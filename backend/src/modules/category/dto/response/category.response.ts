import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { CategoryEntity } from '@/modules/category/entity/category.entity';

export class CategoryResponse extends BaseModelResponseDto {
  @ApiProperty()
  title: string;

  constructor(data: CategoryEntity) {
    super(data);
    this.title = data.title;
  }
}
