import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  UsePipes,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { BaseMessageResponse } from '@/common/base/base-message.response';
import { Roles } from '@/common/decorators/route/roles.decorator';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { InputValidationPipe } from '@/common/pipes/input-validation.pipe';
import { UploadQuestionFileDto } from '@/modules/question-file/dto/request/upload-question-file.dto';
import { QuestionFileResponse } from '@/modules/question-file/dto/response/question-file.response';
import { QuestionFileService } from '@/modules/question-file/question-file.service';
import { UserRole } from '@/modules/user/enum/general.enum';
import { StorageService } from '@/providers/storage/storage.service';

@ApiTags('question-files')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('question-files')
export class QuestionFileController {
  constructor(
    private readonly questionFileService: QuestionFileService,
    private readonly storageService: StorageService,
  ) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('QuestionFile controller is working');
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @UsePipes(new InputValidationPipe())
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        questionId: { type: 'number' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOkResponse({ type: QuestionFileResponse })
  async uploadQuestionFile(
    @Body() input: UploadQuestionFileDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<QuestionFileResponse> {
    const storedFile = await this.storageService.saveExamAsset(file, 'question-files');
    const result = await this.questionFileService.createQuestionFile({
      questionId: Number(input.questionId),
      path: storedFile.path,
    });
    return new QuestionFileResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [QuestionFileResponse] })
  async findQuestionFiles(): Promise<QuestionFileResponse[]> {
    const results = await this.questionFileService.findQuestionFiles();
    return results.map((result) => new QuestionFileResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: QuestionFileResponse })
  async findQuestionFileById(@Param('id', ParseIntPipe) id: number): Promise<QuestionFileResponse> {
    const result = await this.questionFileService.findQuestionFileById(id);
    return new QuestionFileResponse(result);
  }

  @Delete(':id')
  async deleteQuestionFile(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.questionFileService.deleteQuestionFile(id);
    return new BaseMessageResponse('QuestionFile deleted successfully');
  }
}
