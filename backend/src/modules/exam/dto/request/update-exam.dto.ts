import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateExamDto {
  @ApiProperty({ required: false, example: 'EXAM-001' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  code?: string;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  ownerId?: number;

  @ApiProperty({ required: false, example: 'JavaScript Basics' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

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

  @ApiProperty({ required: false, example: 60 })
  @IsOptional()
  @IsNumber()
  gradePercentage?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  languageId?: number;

  @ApiProperty({ required: false, example: 'draft' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  status?: string;

  @ApiProperty({ required: false, example: 20 })
  @IsOptional()
  @IsInt()
  numberOfQuestions?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  categoryId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examTypeId?: number;

  @ApiProperty({ required: false, example: 60 })
  @IsOptional()
  @IsInt()
  examTime?: number;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showCorrection?: boolean;
}
