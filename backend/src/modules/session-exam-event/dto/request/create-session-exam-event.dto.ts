import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional } from 'class-validator';

export class CreateSessionExamEventDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  sessionId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examEventId?: number;
}
