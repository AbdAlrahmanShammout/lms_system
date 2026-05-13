import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateStartFormDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  examInstanceId?: number;

  @ApiProperty({ required: false, example: 'Before you start' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @ApiProperty({ required: false, example: 'Read carefully' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  subTitle?: string;

  @ApiProperty({ required: false, example: 'Exam instructions' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showConfiguration?: boolean;

  @ApiProperty({ required: false, example: true })
  @IsOptional()
  @IsBoolean()
  showCondition?: boolean;

  @ApiProperty({ required: false, example: 'https://example.com/start.png' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  image?: string;
}
