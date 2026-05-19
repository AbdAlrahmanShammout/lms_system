import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateQuestionDto {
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

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showGrade?: boolean;

  @ApiProperty({
    required: false,
    example: true,
    description: 'Required when questionTypeId points to the True/False question type.',
  })
  @IsOptional()
  @IsBoolean()
  trueFalseCorrectAnswer?: boolean;
}
