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
import { CreateUserDto } from '@/modules/user/dto/request/create-user.dto';
import { UpdateUserDto } from '@/modules/user/dto/request/update-user.dto';
import { UserResponse } from '@/modules/user/dto/response/model/user.response';
import { UserRole } from '@/modules/user/enum/general.enum';
import { UserService } from '@/modules/user/user.service';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('User controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: UserResponse })
  async createUser(@Body() input: CreateUserDto): Promise<UserResponse> {
    const result = await this.userService.createUser(input);
    return new UserResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [UserResponse] })
  async findUsers(): Promise<UserResponse[]> {
    const results = await this.userService.findUsers();
    return results.map((result) => new UserResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: UserResponse })
  async findUserById(@Param('id', ParseIntPipe) id: number): Promise<UserResponse> {
    const result = await this.userService.findRequiredUserById(id);
    return new UserResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: UserResponse })
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateUserDto,
  ): Promise<UserResponse> {
    const result = await this.userService.updateUser({ id, ...input });
    return new UserResponse(result);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.userService.deleteUser(id);
    return new BaseMessageResponse('User deleted successfully');
  }
}
