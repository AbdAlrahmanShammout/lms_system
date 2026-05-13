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
import { CreateSessionExamEventDto } from '@/modules/session-exam-event/dto/request/create-session-exam-event.dto';
import { UpdateSessionExamEventDto } from '@/modules/session-exam-event/dto/request/update-session-exam-event.dto';
import { SessionExamEventResponse } from '@/modules/session-exam-event/dto/response/session-exam-event.response';
import { SessionExamEventService } from '@/modules/session-exam-event/session-exam-event.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('session-exam-events')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('session-exam-events')
export class SessionExamEventController {
  constructor(private readonly sessionExamEventService: SessionExamEventService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('SessionExamEvent controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: SessionExamEventResponse })
  async createSessionExamEvent(
    @Body() input: CreateSessionExamEventDto,
  ): Promise<SessionExamEventResponse> {
    const result = await this.sessionExamEventService.createSessionExamEvent(input);
    return new SessionExamEventResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [SessionExamEventResponse] })
  async findSessionExamEvents(): Promise<SessionExamEventResponse[]> {
    const results = await this.sessionExamEventService.findSessionExamEvents();
    return results.map((result) => new SessionExamEventResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: SessionExamEventResponse })
  async findSessionExamEventById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SessionExamEventResponse> {
    const result = await this.sessionExamEventService.findSessionExamEventById(id);
    return new SessionExamEventResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: SessionExamEventResponse })
  async updateSessionExamEvent(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateSessionExamEventDto,
  ): Promise<SessionExamEventResponse> {
    const result = await this.sessionExamEventService.updateSessionExamEvent({ id, ...input });
    return new SessionExamEventResponse(result);
  }

  @Delete(':id')
  async deleteSessionExamEvent(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseMessageResponse> {
    await this.sessionExamEventService.deleteSessionExamEvent(id);
    return new BaseMessageResponse('SessionExamEvent deleted successfully');
  }
}
