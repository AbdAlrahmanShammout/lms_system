import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamFileEntity } from '@/modules/exam-file/entity/exam-file.entity';

export class ExamFileResponse extends BaseModelResponseDto {
  @ApiProperty()
  examId: number;

  @ApiProperty()
  path: string;

  constructor(data: ExamFileEntity) {
    super(data);
    this.examId = data.examId;
    this.path = data.path;
  }
}
