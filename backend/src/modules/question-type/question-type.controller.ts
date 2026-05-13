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
import { CreateQuestionTypeDto } from '@/modules/question-type/dto/request/create-question-type.dto';
import { UpdateQuestionTypeDto } from '@/modules/question-type/dto/request/update-question-type.dto';
import { QuestionTypeResponse } from '@/modules/question-type/dto/response/question-type.response';
import { QuestionTypeService } from '@/modules/question-type/question-type.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('question-types')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('question-types')
export class QuestionTypeController {
  constructor(private readonly questionTypeService: QuestionTypeService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('QuestionType controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionTypeResponse })
  async createQuestionType(@Body() input: CreateQuestionTypeDto): Promise<QuestionTypeResponse> {
    const result = await this.questionTypeService.createQuestionType(input);
    return new QuestionTypeResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [QuestionTypeResponse] })
  async findQuestionTypes(): Promise<QuestionTypeResponse[]> {
    const results = await this.questionTypeService.findQuestionTypes();
    return results.map((result) => new QuestionTypeResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: QuestionTypeResponse })
  async findQuestionTypeById(@Param('id', ParseIntPipe) id: number): Promise<QuestionTypeResponse> {
    const result = await this.questionTypeService.findQuestionTypeById(id);
    return new QuestionTypeResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionTypeResponse })
  async updateQuestionType(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateQuestionTypeDto,
  ): Promise<QuestionTypeResponse> {
    const result = await this.questionTypeService.updateQuestionType({ id, ...input });
    return new QuestionTypeResponse(result);
  }

  @Delete(':id')
  async deleteQuestionType(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.questionTypeService.deleteQuestionType(id);
    return new BaseMessageResponse('QuestionType deleted successfully');
  }
}
