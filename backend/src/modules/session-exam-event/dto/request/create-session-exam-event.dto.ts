import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateSessionExamEventDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  sessionId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  examEventId: number;
}
