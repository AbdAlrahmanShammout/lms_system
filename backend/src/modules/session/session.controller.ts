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
import { CreateSessionDto } from '@/modules/session/dto/request/create-session.dto';
import { UpdateSessionDto } from '@/modules/session/dto/request/update-session.dto';
import { SessionResponse } from '@/modules/session/dto/response/session.response';
import { SessionService } from '@/modules/session/session.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('sessions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('sessions')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Session controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: SessionResponse })
  async createSession(@Body() input: CreateSessionDto): Promise<SessionResponse> {
    const result = await this.sessionService.createSession(input);
    return new SessionResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [SessionResponse] })
  async findSessions(): Promise<SessionResponse[]> {
    const results = await this.sessionService.findSessions();
    return results.map((result) => new SessionResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: SessionResponse })
  async findSessionById(@Param('id', ParseIntPipe) id: number): Promise<SessionResponse> {
    const result = await this.sessionService.findSessionById(id);
    return new SessionResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: SessionResponse })
  async updateSession(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateSessionDto,
  ): Promise<SessionResponse> {
    const result = await this.sessionService.updateSession({ id, ...input });
    return new SessionResponse(result);
  }

  @Delete(':id')
  async deleteSession(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.sessionService.deleteSession(id);
    return new BaseMessageResponse('Session deleted successfully');
  }
}
