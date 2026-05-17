import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';

export class ExamInstanceResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  examId: number | null;

  @ApiProperty({ required: false })
  startFormId: number | null;

  @ApiProperty({ required: false })
  endFormId: number | null;

  @ApiProperty({ required: false })
  name: string | null;

  @ApiProperty({ required: false })
  description: string | null;

  constructor(data: ExamInstanceEntity) {
    super(data);
    this.examId = data.examId;
    this.startFormId = data.startFormId;
    this.endFormId = data.endFormId;
    this.name = data.name;
    this.description = data.description;
  }
}
