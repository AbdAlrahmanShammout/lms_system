import { ApiProperty } from '@nestjs/swagger';

import { CorrectionAnswer } from '@/modules/grading/defs/correction.defs';
import { CorrectionQuestionFieldResponse } from '@/modules/grading/dto/response/correction-question-field.response';

export class CorrectionAnswerResponse {
  @ApiProperty()
  answerId: number;

  @ApiProperty()
  questionId: number;

  @ApiProperty()
  questionText: string;

  @ApiProperty()
  selectedQuestionFieldId: number;

  @ApiProperty()
  selectedField: string;

  @ApiProperty()
  isSelectedFieldCorrect: boolean;

  @ApiProperty({ type: [CorrectionQuestionFieldResponse] })
  correctFields: CorrectionQuestionFieldResponse[];

  @ApiProperty()
  dueGrade: number;

  @ApiProperty()
  filePath: string;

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
