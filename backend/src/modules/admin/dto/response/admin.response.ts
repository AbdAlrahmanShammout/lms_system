import { ApiProperty } from '@nestjs/swagger';

import { BaseModelResponseDto } from '@/common/base/base-model.response';
import { AdminAccountSummary } from '@/modules/admin/defs/admin-account-summary.defs';
import { AdminEntity } from '@/modules/admin/entity/admin.entity';

export class AdminAccountResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ required: false, nullable: true })
  url: string | null;

  @ApiProperty()
  role: string;

  constructor(data: AdminAccountSummary) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.url = data.url;
    this.role = data.role;
  }
}

export class AdminResponse extends BaseModelResponseDto {
  @ApiProperty()
  accountId: number;

  @ApiProperty({ type: AdminAccountResponse, required: false })
  account?: AdminAccountResponse;

  constructor(data: AdminEntity) {
    super(data);
    this.accountId = data.accountId;
    this.account = data.account ? new AdminAccountResponse(data.account) : undefined;
  }
}
