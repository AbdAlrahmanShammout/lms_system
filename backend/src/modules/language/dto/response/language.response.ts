import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { LanguageEntity } from '@/modules/language/entity/language.entity';

export class LanguageResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  name: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  constructor(data: LanguageEntity) {
    super(data);
    this.name = data.name;
    this.description = data.description;
  }
}
