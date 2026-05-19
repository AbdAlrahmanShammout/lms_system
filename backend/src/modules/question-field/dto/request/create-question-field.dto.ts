import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateQuestionFieldDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  questionId: number;

  @ApiProperty({ example: 'A typed superset of JavaScript' })
  @IsNotEmpty()
  @IsString()
  field: string;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean;
}
