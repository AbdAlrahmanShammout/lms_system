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
import { CreateQuestionDto } from '@/modules/question/dto/request/create-question.dto';
import { UpdateQuestionDto } from '@/modules/question/dto/request/update-question.dto';
import { QuestionResponse } from '@/modules/question/dto/response/question.response';
import { QuestionService } from '@/modules/question/question.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('questions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('questions')
export class QuestionController {
  constructor(private readonly questionService: QuestionService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Question controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionResponse })
  async createQuestion(@Body() input: CreateQuestionDto): Promise<QuestionResponse> {
    const result = await this.questionService.createQuestion(input);
    return new QuestionResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [QuestionResponse] })
  async findQuestions(): Promise<QuestionResponse[]> {
    const results = await this.questionService.findQuestions();
    return results.map((result) => new QuestionResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: QuestionResponse })
  async findQuestionById(@Param('id', ParseIntPipe) id: number): Promise<QuestionResponse> {
    const result = await this.questionService.findQuestionById(id);
    return new QuestionResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionResponse })
  async updateQuestion(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateQuestionDto,
  ): Promise<QuestionResponse> {
    const result = await this.questionService.updateQuestion({ id, ...input });
    return new QuestionResponse(result);
  }

  @Delete(':id')
  async deleteQuestion(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.questionService.deleteQuestion(id);
    return new BaseMessageResponse('Question deleted successfully');
  }
}
