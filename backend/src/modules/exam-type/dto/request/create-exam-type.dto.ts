import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateExamTypeDto {
  @ApiProperty({ required: true, example: 'Final Exam' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiProperty({ required: false, example: 'Final course assessment' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
