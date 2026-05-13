import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional } from 'class-validator';

export class CreateExamEventDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examInstanceId?: number;

  @ApiProperty({ required: false, example: '2026-06-01T09:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startDate?: Date | string;

  @ApiProperty({ required: false, example: '2026-06-01T11:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  endDate?: Date | string;
}
