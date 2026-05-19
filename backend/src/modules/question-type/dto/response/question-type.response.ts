import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';

export class QuestionTypeResponse extends BaseModelResponseDto {
  @ApiProperty()
  type: string;

  @ApiProperty({ required: false })
  description: string | null;

  constructor(data: QuestionTypeEntity) {
    super(data);
    this.type = data.type;
    this.description = data.description;
  }
}
