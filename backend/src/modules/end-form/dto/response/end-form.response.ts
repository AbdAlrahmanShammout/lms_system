import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';

export class EndFormResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  examInstanceId: number | null;

  @ApiProperty({ required: false })
  title: string | null;

  @ApiProperty({ required: false })
  subTitle: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  @ApiProperty({ required: false })
  showConfiguration: boolean | null;

  @ApiProperty({ required: false })
  showCondition: boolean | null;

  @ApiProperty({ required: false })
  image: string | null;

  constructor(data: EndFormEntity) {
    super(data);
    this.examInstanceId = data.examInstanceId;
    this.title = data.title;
    this.subTitle = data.subTitle;
    this.description = data.description;
    this.showConfiguration = data.showConfiguration;
    this.showCondition = data.showCondition;
    this.image = data.image;
  }
}
