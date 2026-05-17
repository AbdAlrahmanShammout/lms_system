import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateExamInstanceDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  startFormId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  endFormId?: number;

  @ApiProperty({ required: false, example: 'Version A' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiProperty({ required: false, example: 'Summer version' })
  @IsOptional()
  @IsString()
  description?: string;
}
