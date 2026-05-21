import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateExamInstanceDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  examId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  startFormId: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  endFormId: number;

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
