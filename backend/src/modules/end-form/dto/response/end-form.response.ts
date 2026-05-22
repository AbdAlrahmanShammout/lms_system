import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';

export class EndFormResponse extends BaseModelResponseDto {
  @ApiProperty()
  title: string;

  @ApiProperty({ required: false })
  subTitle: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  @ApiProperty()
  showConfiguration: boolean;

  @ApiProperty()
  showCondition: boolean;

  @ApiProperty({ required: false })
  image: string | null;

  constructor(data: EndFormEntity) {
    super(data);
    this.title = data.title;
    this.subTitle = data.subTitle;
    this.description = data.description;
    this.showConfiguration = data.showConfiguration;
    this.showCondition = data.showCondition;
    this.image = data.image;
  }
}
