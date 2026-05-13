import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateQuestionTypeDto {
  @ApiProperty({ required: false, example: 'MCQ' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  type?: string;

  @ApiProperty({ required: false, example: 'Auto graded when answer field is selected' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  hint?: string;

  @ApiProperty({ required: false, example: 'Multiple choice question' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
