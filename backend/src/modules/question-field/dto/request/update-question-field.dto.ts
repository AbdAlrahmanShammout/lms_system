import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class UpdateQuestionFieldDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  questionId: number;

  @ApiProperty({ example: 'A typed superset of JavaScript' })
  @IsNotEmpty()
  @IsString()
  field: string;

  @ApiProperty({ example: true })
  @IsNotEmpty()
  @IsBoolean()
  isCorrect: boolean;
}
