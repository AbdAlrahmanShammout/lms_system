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
import { CreateExamTypeDto } from '@/modules/exam-type/dto/request/create-exam-type.dto';
import { UpdateExamTypeDto } from '@/modules/exam-type/dto/request/update-exam-type.dto';
import { ExamTypeResponse } from '@/modules/exam-type/dto/response/exam-type.response';
import { ExamTypeService } from '@/modules/exam-type/exam-type.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('exam-types')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('exam-types')
export class ExamTypeController {
  constructor(private readonly examTypeService: ExamTypeService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('ExamType controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamTypeResponse })
  async createExamType(@Body() input: CreateExamTypeDto): Promise<ExamTypeResponse> {
    const result = await this.examTypeService.createExamType(input);
    return new ExamTypeResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [ExamTypeResponse] })
  async findExamTypes(): Promise<ExamTypeResponse[]> {
    const results = await this.examTypeService.findExamTypes();
    return results.map((result) => new ExamTypeResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: ExamTypeResponse })
  async findExamTypeById(@Param('id', ParseIntPipe) id: number): Promise<ExamTypeResponse> {
    const result = await this.examTypeService.findExamTypeById(id);
    return new ExamTypeResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: ExamTypeResponse })
  async updateExamType(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateExamTypeDto,
  ): Promise<ExamTypeResponse> {
    const result = await this.examTypeService.updateExamType({ id, ...input });
    return new ExamTypeResponse(result);
  }

  @Delete(':id')
  async deleteExamType(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.examTypeService.deleteExamType(id);
    return new BaseMessageResponse('ExamType deleted successfully');
  }
}
