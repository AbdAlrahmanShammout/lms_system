import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateQuestionTypeDto {
  @ApiProperty({ required: true, example: 'MCQ' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  type: string;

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
