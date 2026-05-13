import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class StartAssignmentDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  examEventId: number;
}
