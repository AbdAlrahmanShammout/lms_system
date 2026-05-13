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
import { CreateQuestionFieldDto } from '@/modules/question-field/dto/request/create-question-field.dto';
import { UpdateQuestionFieldDto } from '@/modules/question-field/dto/request/update-question-field.dto';
import { QuestionFieldResponse } from '@/modules/question-field/dto/response/question-field.response';
import { QuestionFieldService } from '@/modules/question-field/question-field.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('question-fields')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('question-fields')
export class QuestionFieldController {
  constructor(private readonly questionFieldService: QuestionFieldService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('QuestionField controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionFieldResponse })
  async createQuestionField(@Body() input: CreateQuestionFieldDto): Promise<QuestionFieldResponse> {
    const result = await this.questionFieldService.createQuestionField(input);
    return new QuestionFieldResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [QuestionFieldResponse] })
  async findQuestionFields(): Promise<QuestionFieldResponse[]> {
    const results = await this.questionFieldService.findQuestionFields();
    return results.map((result) => new QuestionFieldResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: QuestionFieldResponse })
  async findQuestionFieldById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<QuestionFieldResponse> {
    const result = await this.questionFieldService.findQuestionFieldById(id);
    return new QuestionFieldResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: QuestionFieldResponse })
  async updateQuestionField(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateQuestionFieldDto,
  ): Promise<QuestionFieldResponse> {
    const result = await this.questionFieldService.updateQuestionField({ id, ...input });
    return new QuestionFieldResponse(result);
  }

  @Delete(':id')
  async deleteQuestionField(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.questionFieldService.deleteQuestionField(id);
    return new BaseMessageResponse('QuestionField deleted successfully');
  }
}
