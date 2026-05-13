import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateLanguageDto {
  @ApiProperty({ required: false, example: 'English' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiProperty({ required: false, example: 'English language' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
