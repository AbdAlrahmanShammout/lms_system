import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty } from 'class-validator';

export class UpdateExamEventDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  examId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  examInstanceId: number;

  @ApiProperty({ example: '2026-06-01T09:00:00.000Z' })
  @IsNotEmpty()
  @IsDateString()
  startDate: Date | string;

  @ApiProperty({ example: '2026-06-01T11:00:00.000Z' })
  @IsNotEmpty()
  @IsDateString()
  endDate: Date | string;
}
