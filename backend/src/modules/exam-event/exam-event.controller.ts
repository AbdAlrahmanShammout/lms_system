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
import { CreateExamEventDto } from '@/modules/exam-event/dto/request/create-exam-event.dto';
import { UpdateExamEventDto } from '@/modules/exam-event/dto/request/update-exam-event.dto';
import { ExamEventResponse } from '@/modules/exam-event/dto/response/exam-event.response';
import { StudentOpenExamEventResponse } from '@/modules/exam-event/dto/response/student-open-exam-event.response';
import { ExamEventService } from '@/modules/exam-event/exam-event.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('exam-events')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('exam-events')
export class ExamEventController {
  constructor(private readonly examEventService: ExamEventService) {}

  @Get('admin/test')
  @Roles(UserRole.SUPER_ADMIN)
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('ExamEvent controller is working');
  }

  @Get('open')
  @Roles(UserRole.STUDENT, UserRole.SUPER_ADMIN)
  @ApiOkResponse({ type: [StudentOpenExamEventResponse] })
  async findOpenExamEvents(): Promise<StudentOpenExamEventResponse[]> {
    const results = await this.examEventService.findOpenExamEvents();
    return results.map((row) => new StudentOpenExamEventResponse(row));
  }

  @Post()
  @Roles(UserRole.SUPER_ADMIN)
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamEventResponse })
  async createExamEvent(@Body() input: CreateExamEventDto): Promise<ExamEventResponse> {
    const result = await this.examEventService.createExamEvent(input);
    return new ExamEventResponse(result);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  @ApiOkResponse({ type: [ExamEventResponse] })
  async findExamEvents(): Promise<ExamEventResponse[]> {
    const results = await this.examEventService.findExamEvents();
    return results.map((result) => new ExamEventResponse(result));
  }

  @Get(':id')
  @Roles(UserRole.SUPER_ADMIN)
  @ApiOkResponse({ type: ExamEventResponse })
  async findExamEventById(@Param('id', ParseIntPipe) id: number): Promise<ExamEventResponse> {
    const result = await this.examEventService.findExamEventById(id);
    return new ExamEventResponse(result);
  }

  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN)
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamEventResponse })
  async updateExamEvent(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateExamEventDto,
  ): Promise<ExamEventResponse> {
    const result = await this.examEventService.updateExamEvent({ id, ...input });
    return new ExamEventResponse(result);
  }

  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN)
  async deleteExamEvent(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.examEventService.deleteExamEvent(id);
    return new BaseMessageResponse('ExamEvent deleted successfully');
  }
}
