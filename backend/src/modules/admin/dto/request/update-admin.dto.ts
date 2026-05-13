import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateAdminDto {
  @ApiProperty({ required: false, example: 1 })
  @IsOptional()
  @IsInt()
  accountId?: number;
}
