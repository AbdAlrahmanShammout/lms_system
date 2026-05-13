import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { QuestionEntity } from '@/modules/question/entity/question.entity';

export class QuestionResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  examInstanceId: number | null;

  @ApiProperty({ required: false })
  questionTypeId: number | null;

  @ApiProperty({ required: false })
  questionText: string | null;

  @ApiProperty({ required: false })
  questionNumber: number | null;

  @ApiProperty({ required: false })
  correctAnswerGrade: number | null;

  @ApiProperty({ required: false })
  wrongAnswerGrade: number | null;

  @ApiProperty({ required: false })
  hint: string | null;

  @ApiProperty({ required: false })
  showGrade: boolean | null;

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
