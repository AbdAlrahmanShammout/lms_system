import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateExamInstanceDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  examId: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  startFormId?: number;

  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  endFormId?: number;

  @ApiProperty({ example: 'Version A' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiProperty({ required: false, example: 'Summer version' })
  @IsOptional()
  @IsString()
  description?: string;
}
