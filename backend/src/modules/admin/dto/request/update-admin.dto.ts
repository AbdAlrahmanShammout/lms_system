import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class UpdateAdminDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsInt()
  accountId: number;
}
