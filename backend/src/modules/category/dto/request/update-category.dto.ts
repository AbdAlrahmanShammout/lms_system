import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateCategoryDto {
  @ApiProperty({ required: false, example: 'Programming' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;
}
