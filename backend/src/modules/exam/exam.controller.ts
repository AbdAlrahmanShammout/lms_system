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
import { CreateExamDto } from '@/modules/exam/dto/request/create-exam.dto';
import { UpdateExamDto } from '@/modules/exam/dto/request/update-exam.dto';
import { ExamResponse } from '@/modules/exam/dto/response/exam.response';
import { ExamService } from '@/modules/exam/exam.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('exams')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('exams')
export class ExamController {
  constructor(private readonly examService: ExamService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Exam controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamResponse })
  async createExam(@Body() input: CreateExamDto): Promise<ExamResponse> {
    const result = await this.examService.createExam(input);
    return new ExamResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [ExamResponse] })
  async findExams(): Promise<ExamResponse[]> {
    const results = await this.examService.findExams();
    return results.map((result) => new ExamResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: ExamResponse })
  async findExamById(@Param('id', ParseIntPipe) id: number): Promise<ExamResponse> {
    const result = await this.examService.findExamById(id);
    return new ExamResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamResponse })
  async updateExam(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateExamDto,
  ): Promise<ExamResponse> {
    const result = await this.examService.updateExam({ id, ...input });
    return new ExamResponse(result);
  }

  @Delete(':id')
  async deleteExam(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.examService.deleteExam(id);
    return new BaseMessageResponse('Exam deleted successfully');
  }
}
