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
import { CreateExamInstanceDto } from '@/modules/exam-instance/dto/request/create-exam-instance.dto';
import { UpdateExamInstanceDto } from '@/modules/exam-instance/dto/request/update-exam-instance.dto';
import { ExamInstanceResponse } from '@/modules/exam-instance/dto/response/exam-instance.response';
import { ExamInstanceService } from '@/modules/exam-instance/exam-instance.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('exam-instances')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('exam-instances')
export class ExamInstanceController {
  constructor(private readonly examInstanceService: ExamInstanceService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('ExamInstance controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamInstanceResponse })
  async createExamInstance(@Body() input: CreateExamInstanceDto): Promise<ExamInstanceResponse> {
    const result = await this.examInstanceService.createExamInstance(input);
    return new ExamInstanceResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [ExamInstanceResponse] })
  async findExamInstances(): Promise<ExamInstanceResponse[]> {
    const results = await this.examInstanceService.findExamInstances();
    return results.map((result) => new ExamInstanceResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: ExamInstanceResponse })
  async findExamInstanceById(@Param('id', ParseIntPipe) id: number): Promise<ExamInstanceResponse> {
    const result = await this.examInstanceService.findExamInstanceById(id);
    return new ExamInstanceResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamInstanceResponse })
  async updateExamInstance(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateExamInstanceDto,
  ): Promise<ExamInstanceResponse> {
    const result = await this.examInstanceService.updateExamInstance({ id, ...input });
    return new ExamInstanceResponse(result);
  }

  @Delete(':id')
  async deleteExamInstance(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.examInstanceService.deleteExamInstance(id);
    return new BaseMessageResponse('ExamInstance deleted successfully');
  }
}
