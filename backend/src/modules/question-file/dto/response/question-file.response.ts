import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionFileEntity } from '@/modules/question-file/entity/question-file.entity';

export class QuestionFileResponse extends BaseModelResponseDto {
  @ApiProperty()
  questionId: number;

  @ApiProperty()
  path: string;

  constructor(data: QuestionFileEntity) {
    super(data);
    this.questionId = data.questionId;
    this.path = data.path;
  }
}
