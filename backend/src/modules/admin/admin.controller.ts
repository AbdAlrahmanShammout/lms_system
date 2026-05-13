import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { BaseMessageResponse } from '@/common/base/base-message.response';
import { Roles } from '@/common/decorators/route/roles.decorator';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { InputValidationPipe } from '@/common/pipes/input-validation.pipe';
import { AdminService } from '@/modules/admin/admin.service';
import { CreateAdminDto } from '@/modules/admin/dto/request/create-admin.dto';
import { UpdateAdminDto } from '@/modules/admin/dto/request/update-admin.dto';
import { AdminResponse } from '@/modules/admin/dto/response/admin.response';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('admins')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('admins')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Admin controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: AdminResponse })
  async createAdmin(@Body() input: CreateAdminDto): Promise<AdminResponse> {
    const result = await this.adminService.createAdmin(input);
    return new AdminResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [AdminResponse] })
  async findAdmins(): Promise<AdminResponse[]> {
    const results = await this.adminService.findAdmins();
    return results.map((result) => new AdminResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: AdminResponse })
  async findAdminById(@Param('id', ParseIntPipe) id: number): Promise<AdminResponse> {
    const result = await this.adminService.findAdminById(id);
    return new AdminResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: AdminResponse })
  async updateAdmin(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateAdminDto,
  ): Promise<AdminResponse> {
    const result = await this.adminService.updateAdmin({ id, ...input });
    return new AdminResponse(result);
  }

  @Delete(':id')
  async deleteAdmin(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.adminService.deleteAdmin(id);
    return new BaseMessageResponse('Admin deleted successfully');
  }
}
