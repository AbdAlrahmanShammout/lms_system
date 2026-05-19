import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionEntity } from '@/modules/question/entity/question.entity';

export class QuestionResponse extends BaseModelResponseDto {
  @ApiProperty()
  examInstanceId: number;

  @ApiProperty()
  questionTypeId: number;

  @ApiProperty()
  questionText: string;

  @ApiProperty()
  questionNumber: number;

  @ApiProperty()
  correctAnswerGrade: number;

  @ApiProperty()
  wrongAnswerGrade: number;

  @ApiProperty({ required: false })
  hint: string | null;

  @ApiProperty()
  showGrade: boolean;

  constructor(data: QuestionEntity) {
    super(data);
    this.examInstanceId = data.examInstanceId;
    this.questionTypeId = data.questionTypeId;
    this.questionText = data.questionText;
    this.questionNumber = data.questionNumber;
    this.correctAnswerGrade = data.correctAnswerGrade;
    this.wrongAnswerGrade = data.wrongAnswerGrade;
    this.hint = data.hint;
    this.showGrade = data.showGrade;
  }
}
