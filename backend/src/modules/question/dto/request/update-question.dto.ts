import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateQuestionDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examInstanceId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  questionTypeId?: number;

  @ApiProperty({ required: false, example: 'What is TypeScript?' })
  @IsOptional()
  @IsString()
  questionText?: string;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  questionNumber?: number;

  @ApiProperty({ required: false, example: 5 })
  @IsOptional()
  @IsNumber()
  correctAnswerGrade?: number;

  @ApiProperty({ required: false, example: 0 })
  @IsOptional()
  @IsNumber()
  wrongAnswerGrade?: number;

  @ApiProperty({ required: false, example: 'Think about typing' })
  @IsOptional()
  @IsString()
  hint?: string;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showGrade?: boolean;
}
