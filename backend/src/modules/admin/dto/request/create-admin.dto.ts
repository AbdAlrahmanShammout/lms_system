import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateAdminDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  accountId: number;
}
