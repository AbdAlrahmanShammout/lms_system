import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateStartFormDto {
  @ApiProperty({ example: 'Before you start' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ required: false, example: 'Read carefully' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  subTitle?: string;

  @ApiProperty({ required: false, example: 'Exam instructions' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: true })
  @IsNotEmpty()
  @IsBoolean()
  showConfiguration: boolean;

  @ApiProperty({ example: true })
  @IsNotEmpty()
  @IsBoolean()
  showCondition: boolean;

  @ApiProperty({ required: false, example: 'https://example.com/start.png' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  image?: string;
}
