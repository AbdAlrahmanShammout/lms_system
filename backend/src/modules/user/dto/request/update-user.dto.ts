import { ApiProperty } from '@nestjs/swagger';
import { Transform, TransformFnParams } from 'class-transformer';
import { IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

import { trimAndRemoveExtraWhiteSpaces } from '@/common/helpers/string.helper';
import { UserRole } from '@/modules/user/enum/general.enum';

export class UpdateUserDto {
  @ApiProperty({ required: false, example: 'https://example.com/users/1' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  url?: string;

  @ApiProperty({ required: false, example: 'John Doe' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Transform(({ value }: TransformFnParams) => trimAndRemoveExtraWhiteSpaces(value))
  name?: string;

  @ApiProperty({ required: false, example: 'john.doe@email.com' })
  @IsOptional()
  @IsString()
  @IsEmail()
  @Transform(({ value }: TransformFnParams) => trimAndRemoveExtraWhiteSpaces(value).toLowerCase())
  email?: string;

  @ApiProperty({ required: false, enum: UserRole, example: UserRole.STUDENT })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({ required: false, example: 'Strong password?' })
  @IsOptional()
  @IsString()
  @MinLength(8)
  @MaxLength(255)
  password?: string;
}
