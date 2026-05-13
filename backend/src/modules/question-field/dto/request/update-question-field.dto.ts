import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateQuestionFieldDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  questionId?: number;

  @ApiProperty({ required: false, example: 'A typed superset of JavaScript' })
  @IsOptional()
  @IsString()
  field?: string;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean;
}
