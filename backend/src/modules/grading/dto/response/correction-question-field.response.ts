import { ApiProperty } from '@nestjs/swagger';

import { CorrectionQuestionField } from '@/modules/grading/defs/correction.defs';

export class CorrectionQuestionFieldResponse {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false })
  field: string | null;

  @ApiProperty({ required: false })
  isCorrect: boolean | null;

  constructor(data: CorrectionQuestionField) {
    this.id = data.id;
    this.field = data.field;
    this.isCorrect = data.isCorrect;
  }
}
