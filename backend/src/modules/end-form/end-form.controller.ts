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
import { CreateEndFormDto } from '@/modules/end-form/dto/request/create-end-form.dto';
import { UpdateEndFormDto } from '@/modules/end-form/dto/request/update-end-form.dto';
import { EndFormResponse } from '@/modules/end-form/dto/response/end-form.response';
import { EndFormService } from '@/modules/end-form/end-form.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('end-forms')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('end-forms')
export class EndFormController {
  constructor(private readonly endFormService: EndFormService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('EndForm controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: EndFormResponse })
  async createEndForm(@Body() input: CreateEndFormDto): Promise<EndFormResponse> {
    const result = await this.endFormService.createEndForm(input);
    return new EndFormResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [EndFormResponse] })
  async findEndForms(): Promise<EndFormResponse[]> {
    const results = await this.endFormService.findEndForms();
    return results.map((result) => new EndFormResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: EndFormResponse })
  async findEndFormById(@Param('id', ParseIntPipe) id: number): Promise<EndFormResponse> {
    const result = await this.endFormService.findEndFormById(id);
    return new EndFormResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: EndFormResponse })
  async updateEndForm(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateEndFormDto,
  ): Promise<EndFormResponse> {
    const result = await this.endFormService.updateEndForm({ id, ...input });
    return new EndFormResponse(result);
  }

  @Delete(':id')
  async deleteEndForm(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.endFormService.deleteEndForm(id);
    return new BaseMessageResponse('EndForm deleted successfully');
  }
}
