import { ApiProperty } from '@nestjs/swagger';
import { Transform, TransformFnParams } from 'class-transformer';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

import { trimAndRemoveExtraWhiteSpaces } from '@/common/helpers/string.helper';
import { UserRole } from '@/modules/user/enum/general.enum';

export class UpdateUserDto {
  @ApiProperty({ required: false, example: 'https://example.com/users/1' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  url?: string;

  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  @Transform(({ value }: TransformFnParams) => trimAndRemoveExtraWhiteSpaces(value))
  name: string;

  @ApiProperty({ example: 'john.doe@email.com' })
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  @Transform(({ value }: TransformFnParams) => trimAndRemoveExtraWhiteSpaces(value).toLowerCase())
  email: string;

  @ApiProperty({ enum: UserRole, example: UserRole.STUDENT })
  @IsNotEmpty()
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({ example: 'Strong password?' })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @MaxLength(255)
  password: string;
}
