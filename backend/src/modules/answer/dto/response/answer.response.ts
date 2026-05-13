import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { AnswerEntity } from '@/modules/answer/entity/answer.entity';

export class AnswerResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  assignmentUserId: number | null;

  @ApiProperty({ required: false })
  questionId: number | null;

  @ApiProperty({ required: false })
  questionFieldId: number | null;

  @ApiProperty({ required: false })
  dueGrade: number | null;

  @ApiProperty({ required: false })
  filePath: string | null;

  constructor(data: AnswerEntity) {
    super(data);
    this.assignmentUserId = data.assignmentUserId;
    this.questionId = data.questionId;
    this.questionFieldId = data.questionFieldId;
    this.dueGrade = data.dueGrade;
    this.filePath = data.filePath;
  }
}
