import { ApiProperty } from '@nestjs/swagger';

import { CorrectionQuestionField } from '@/modules/grading/defs/correction.defs';

export class CorrectionQuestionFieldResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  field: string;

  @ApiProperty()
  isCorrect: boolean;

  constructor(data: CorrectionQuestionField) {
    this.id = data.id;
    this.field = data.field;
    this.isCorrect = data.isCorrect;
  }
}
