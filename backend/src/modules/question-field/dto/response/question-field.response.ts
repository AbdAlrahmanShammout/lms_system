import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';

export class QuestionFieldResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  questionId: number | null;

  @ApiProperty({ required: false })
  field: string | null;

  @ApiProperty({ required: false })
  isCorrect: boolean | null;

  constructor(data: QuestionFieldEntity) {
    super(data);
    this.questionId = data.questionId;
    this.field = data.field;
    this.isCorrect = data.isCorrect;
  }
}
