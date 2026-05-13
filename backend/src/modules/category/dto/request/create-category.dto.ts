import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ required: true, example: 'Programming' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;
}
