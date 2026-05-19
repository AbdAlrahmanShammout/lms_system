import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateEndFormDto {
  @ApiProperty({ example: 'Completed' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ required: false, example: 'Thank you' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  subTitle?: string;

  @ApiProperty({ required: false, example: 'Next steps' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false, example: false })
  @IsOptional()
  @IsBoolean()
  showConfiguration?: boolean;

  @ApiProperty({ required: false, example: false })
  @IsOptional()
  @IsBoolean()
  showCondition?: boolean;

  @ApiProperty({ required: false, example: 'https://example.com/end.png' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  image?: string;
}
