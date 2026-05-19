import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';

export class QuestionFieldResponse extends BaseModelResponseDto {
  @ApiProperty()
  questionId: number;

  @ApiProperty()
  field: string;

  @ApiProperty()
  isCorrect: boolean;

  constructor(data: QuestionFieldEntity) {
    super(data);
    this.questionId = data.questionId;
    this.field = data.field;
    this.isCorrect = data.isCorrect;
  }
}
