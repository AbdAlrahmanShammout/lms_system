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
import { CreateLanguageDto } from '@/modules/language/dto/request/create-language.dto';
import { UpdateLanguageDto } from '@/modules/language/dto/request/update-language.dto';
import { LanguageResponse } from '@/modules/language/dto/response/language.response';
import { LanguageService } from '@/modules/language/language.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('languages')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('languages')
export class LanguageController {
  constructor(private readonly languageService: LanguageService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Language controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: LanguageResponse })
  async createLanguage(@Body() input: CreateLanguageDto): Promise<LanguageResponse> {
    const result = await this.languageService.createLanguage(input);
    return new LanguageResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [LanguageResponse] })
  async findLanguages(): Promise<LanguageResponse[]> {
    const results = await this.languageService.findLanguages();
    return results.map((result) => new LanguageResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: LanguageResponse })
  async findLanguageById(@Param('id', ParseIntPipe) id: number): Promise<LanguageResponse> {
    const result = await this.languageService.findLanguageById(id);
    return new LanguageResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: LanguageResponse })
  async updateLanguage(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateLanguageDto,
  ): Promise<LanguageResponse> {
    const result = await this.languageService.updateLanguage({ id, ...input });
    return new LanguageResponse(result);
  }

  @Delete(':id')
  async deleteLanguage(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.languageService.deleteLanguage(id);
    return new BaseMessageResponse('Language deleted successfully');
  }
}
