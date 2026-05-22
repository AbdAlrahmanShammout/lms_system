import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateQuestionDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  examInstanceId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  questionTypeId: number;

  @ApiProperty({ example: 'What is TypeScript?' })
  @IsNotEmpty()
  @IsString()
  questionText: string;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  questionNumber: number;

  @ApiProperty({ example: 5 })
  @IsNotEmpty()
  @IsNumber()
  correctAnswerGrade: number;

  @ApiProperty({ example: 0 })
  @IsNotEmpty()
  @IsNumber()
  wrongAnswerGrade: number;

  @ApiProperty({ required: false, example: 'Think about typing' })
  @IsOptional()
  @IsString()
  hint?: string;

  @ApiProperty({ example: true })
  @IsNotEmpty()
  @IsBoolean()
  showGrade: boolean;
}
