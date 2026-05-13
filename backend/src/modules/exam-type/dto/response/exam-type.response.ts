import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamTypeEntity } from '@/modules/exam-type/entity/exam-type.entity';

export class ExamTypeResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  name: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  constructor(data: ExamTypeEntity) {
    super(data);
    this.name = data.name;
    this.description = data.description;
  }
}
