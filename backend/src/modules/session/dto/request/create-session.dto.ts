import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateSessionDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  courseId?: number;

  @ApiProperty({ required: false, example: 'Live Exam Session' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @ApiProperty({ required: false, example: '2026-06-01T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  date?: Date | string;

  @ApiProperty({ required: false, example: '1970-01-01T09:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  startTime?: Date | string;

  @ApiProperty({ required: false, example: '1970-01-01T11:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  endTime?: Date | string;

  @ApiProperty({ required: false, example: '1970-01-01T02:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  actualTime?: Date | string;

  @ApiProperty({ required: false, example: 'https://example.com/live-session' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  url?: string;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  sessionNumber?: number;
}
