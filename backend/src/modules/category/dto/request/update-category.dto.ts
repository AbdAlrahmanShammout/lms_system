import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class UpdateCategoryDto {
  @ApiProperty({ example: 'Programming' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;
}
