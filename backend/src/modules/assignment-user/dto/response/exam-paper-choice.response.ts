import { ApiProperty } from '@nestjs/swagger';

import { ExamPaperChoice } from '@/modules/assignment-user/defs/exam-paper.defs';

export class ExamPaperChoiceResponse {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false })
  choiceText: string | null;

  constructor(data: ExamPaperChoice) {
    this.id = data.id;
    this.choiceText = data.choiceText;
  }
}
