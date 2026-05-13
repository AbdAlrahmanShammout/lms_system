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
import { CreateCategoryDto } from '@/modules/category/dto/request/create-category.dto';
import { UpdateCategoryDto } from '@/modules/category/dto/request/update-category.dto';
import { CategoryResponse } from '@/modules/category/dto/response/category.response';
import { CategoryService } from '@/modules/category/category.service';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('Category controller is working');
  }

  @Post()
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: CategoryResponse })
  async createCategory(@Body() input: CreateCategoryDto): Promise<CategoryResponse> {
    const result = await this.categoryService.createCategory(input);
    return new CategoryResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [CategoryResponse] })
  async findCategorys(): Promise<CategoryResponse[]> {
    const results = await this.categoryService.findCategorys();
    return results.map((result) => new CategoryResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: CategoryResponse })
  async findCategoryById(@Param('id', ParseIntPipe) id: number): Promise<CategoryResponse> {
    const result = await this.categoryService.findCategoryById(id);
    return new CategoryResponse(result);
  }

  @Patch(':id')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: CategoryResponse })
  async updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateCategoryDto,
  ): Promise<CategoryResponse> {
    const result = await this.categoryService.updateCategory({ id, ...input });
    return new CategoryResponse(result);
  }

  @Delete(':id')
  async deleteCategory(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.categoryService.deleteCategory(id);
    return new BaseMessageResponse('Category deleted successfully');
  }
}
