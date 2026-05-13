import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { ExamEntity } from '@/modules/exam/entity/exam.entity';

export class ExamResponse extends BaseModelResponseDto {
  @ApiProperty({ required: false })
  code: string | null;

  @ApiProperty({ required: false })
  ownerId: number | null;

  @ApiProperty({ required: false })
  title: string | null;

  @ApiProperty({ required: false })
  subTitle: string | null;

  @ApiProperty({ required: false })
  image: string | null;

  @ApiProperty({ required: false })
  gradePercentage: number | null;

  @ApiProperty({ required: false })
  languageId: number | null;

  @ApiProperty({ required: false })
  status: string | null;

  @ApiProperty({ required: false })
  numberOfQuestions: number | null;

  @ApiProperty({ required: false })
  categoryId: number | null;

  @ApiProperty({ required: false })
  examTypeId: number | null;

  @ApiProperty({ required: false })
  examTime: number | null;

  @ApiProperty({ required: false })
  showCorrection: boolean | null;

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
