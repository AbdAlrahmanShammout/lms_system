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
import { CreateStartFormDto } from '@/modules/start-form/dto/request/create-start-form.dto';
import { UpdateStartFormDto } from '@/modules/start-form/dto/request/update-start-form.dto';
import { StartFormResponse } from '@/modules/start-form/dto/response/start-form.response';
import { StartFormService } from '@/modules/start-form/start-form.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('start-forms')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('start-forms')
export class StartFormController {
  constructor(private readonly startFormService: StartFormService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('StartForm controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: StartFormResponse })
  async createStartForm(@Body() input: CreateStartFormDto): Promise<StartFormResponse> {
    const result = await this.startFormService.createStartForm(input);
    return new StartFormResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [StartFormResponse] })
  async findStartForms(): Promise<StartFormResponse[]> {
    const results = await this.startFormService.findStartForms();
    return results.map((result) => new StartFormResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: StartFormResponse })
  async findStartFormById(@Param('id', ParseIntPipe) id: number): Promise<StartFormResponse> {
    const result = await this.startFormService.findStartFormById(id);
    return new StartFormResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: StartFormResponse })
  async updateStartForm(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateStartFormDto,
  ): Promise<StartFormResponse> {
    const result = await this.startFormService.updateStartForm({ id, ...input });
    return new StartFormResponse(result);
  }

  @Delete(':id')
  async deleteStartForm(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.startFormService.deleteStartForm(id);
    return new BaseMessageResponse('StartForm deleted successfully');
  }
}
