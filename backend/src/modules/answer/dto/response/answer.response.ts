import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { AnswerEntity } from '@/modules/answer/entity/answer.entity';

export class AnswerResponse extends BaseModelResponseDto {
  @ApiProperty()
  assignmentUserId: number;

  @ApiProperty()
  questionId: number;

  @ApiProperty()
  questionFieldId: number;

  @ApiProperty()
  dueGrade: number;

  @ApiProperty()
  filePath: string;

  constructor(data: AnswerEntity) {
    super(data);
    this.assignmentUserId = data.assignmentUserId;
    this.questionId = data.questionId;
    this.questionFieldId = data.questionFieldId;
    this.dueGrade = data.dueGrade;
    this.filePath = data.filePath;
  }
}
