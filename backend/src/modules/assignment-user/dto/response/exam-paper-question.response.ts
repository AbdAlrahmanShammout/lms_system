import { ApiProperty } from '@nestjs/swagger';

import { ExamPaperQuestion } from '@/modules/assignment-user/defs/exam-paper.defs';
import { ExamPaperChoiceResponse } from '@/modules/assignment-user/dto/response/exam-paper-choice.response';

export class ExamPaperQuestionResponse {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false })
  questionText: string | null;

  @ApiProperty({ required: false })
  questionNumber: number | null;

  @ApiProperty({ required: false })
  questionTypeId: number | null;

  @ApiProperty({ type: [ExamPaperChoiceResponse] })
  choices: ExamPaperChoiceResponse[];

  constructor(data: ExamPaperQuestion) {
    this.id = data.id;
    this.questionText = data.questionText;
    this.questionNumber = data.questionNumber;
    this.questionTypeId = data.questionTypeId;
    this.choices = data.choices.map((choice) => new ExamPaperChoiceResponse(choice));
  }
}
