import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateExamTypeDto {
  @ApiProperty({ required: false, example: 'Final Exam' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiProperty({ required: false, example: 'Final course assessment' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
