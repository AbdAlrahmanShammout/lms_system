import { ApiProperty } from '@nestjs/swagger';
import { ExamStatus } from '@prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateExamDto {
  @ApiProperty({ example: 'EXAM-001' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  ownerId: number;

  @ApiProperty({ example: 'JavaScript Basics' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ required: false, example: 'Beginner Level' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  subTitle?: string;

  @ApiProperty({ required: false, example: 'https://example.com/image.png' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  image?: string;

  @ApiProperty({ example: 60 })
  @IsNotEmpty()
  @IsNumber()
  gradePercentage: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  languageId: number;

  @ApiProperty({ enum: ExamStatus, example: ExamStatus.Active })
  @IsEnum(ExamStatus)
  status: ExamStatus;

  @ApiProperty({ example: 20 })
  @IsNotEmpty()
  @IsInt()
  numberOfQuestions: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  categoryId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  examTypeId: number;

  @ApiProperty({ example: 60 })
  @IsNotEmpty()
  @IsInt()
  examTime: number;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showCorrection?: boolean;
}
