import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class UploadAnswerFileDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  assignmentUserId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  questionId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  questionFieldId: number;
}
