import { ApiProperty } from '@nestjs/swagger';

import { CorrectionAnswer } from '@/modules/grading/defs/correction.defs';
import { CorrectionQuestionFieldResponse } from '@/modules/grading/dto/response/correction-question-field.response';

export class CorrectionAnswerResponse {
  @ApiProperty()
  answerId: number;

  @ApiProperty({ required: false })
  questionId: number | null;

  @ApiProperty({ required: false })
  questionText: string | null;

  @ApiProperty({ required: false })
  selectedQuestionFieldId: number | null;

  @ApiProperty({ required: false })
  selectedField: string | null;

  @ApiProperty({ required: false })
  isSelectedFieldCorrect: boolean | null;

  @ApiProperty({ type: [CorrectionQuestionFieldResponse] })
  correctFields: CorrectionQuestionFieldResponse[];

  @ApiProperty({ required: false })
  dueGrade: number | null;

  @ApiProperty({ required: false })
  filePath: string | null;

  constructor(data: CorrectionAnswer) {
    this.answerId = data.answerId;
    this.questionId = data.questionId;
    this.questionText = data.questionText;
    this.selectedQuestionFieldId = data.selectedQuestionFieldId;
    this.selectedField = data.selectedField;
    this.isSelectedFieldCorrect = data.isSelectedFieldCorrect;
    this.correctFields = data.correctFields.map(
      (field) => new CorrectionQuestionFieldResponse(field),
    );
    this.dueGrade = data.dueGrade;
    this.filePath = data.filePath;
  }
}
