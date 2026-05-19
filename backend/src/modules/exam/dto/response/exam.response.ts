import { ApiProperty } from '@nestjs/swagger';
import { ExamStatus } from '@prisma/client';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamEntity } from '@/modules/exam/entity/exam.entity';

export class ExamResponse extends BaseModelResponseDto {
  @ApiProperty()
  code: string;

  @ApiProperty()
  ownerId: number;

  @ApiProperty()
  title: string;

  @ApiProperty({ required: false })
  subTitle: string | null;

  @ApiProperty({ required: false })
  image: string | null;

  @ApiProperty()
  gradePercentage: number;

  @ApiProperty()
  languageId: number;

  @ApiProperty({ enum: ExamStatus })
  status: ExamStatus;

  @ApiProperty()
  numberOfQuestions: number;

  @ApiProperty()
  categoryId: number;

  @ApiProperty()
  examTypeId: number;

  @ApiProperty()
  examTime: number;

  @ApiProperty()
  showCorrection: boolean;

  constructor(data: ExamEntity) {
    super(data);
    this.code = data.code;
    this.ownerId = data.ownerId;
    this.title = data.title;
    this.subTitle = data.subTitle;
    this.image = data.image;
    this.gradePercentage = data.gradePercentage;
    this.languageId = data.languageId;
    this.status = data.status;
    this.numberOfQuestions = data.numberOfQuestions;
    this.categoryId = data.categoryId;
    this.examTypeId = data.examTypeId;
    this.examTime = data.examTime;
    this.showCorrection = data.showCorrection;
  }
}
