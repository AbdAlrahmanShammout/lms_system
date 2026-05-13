import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';

export class QuestionTypeResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  type: string | null;

  @ApiProperty({ required: false })
  hint: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  constructor(data: QuestionTypeEntity) {
    super(data);
    this.type = data.type;
    this.hint = data.hint;
    this.description = data.description;
  }
}
