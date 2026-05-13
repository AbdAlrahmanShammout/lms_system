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
import { UploadExamFileDto } from '@/modules/exam-file/dto/request/upload-exam-file.dto';
import { ExamFileResponse } from '@/modules/exam-file/dto/response/exam-file.response';
import { ExamFileService } from '@/modules/exam-file/exam-file.service';
import { UserRole } from '@/modules/user/enum/general.enum';
import { StorageService } from '@/providers/storage/storage.service';

@ApiTags('exam-files')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('exam-files')
export class ExamFileController {
  constructor(
    private readonly examFileService: ExamFileService,
    private readonly storageService: StorageService,
  ) {}

  @Get('admin/test')
  getAdminTest(): BaseMessageResponse {
    return new BaseMessageResponse('ExamFile controller is working');
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @UsePipes(new InputValidationPipe())
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        examId: { type: 'number' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOkResponse({ type: ExamFileResponse })
  async uploadExamFile(
    @Body() input: UploadExamFileDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ExamFileResponse> {
    const storedFile = await this.storageService.saveExamAsset(file, 'exam-files');
    const result = await this.examFileService.createExamFile({
      examId: Number(input.examId),
      path: storedFile.path,
    });
    return new ExamFileResponse(result);
  }

  @Get()
  @ApiOkResponse({ type: [ExamFileResponse] })
  async findExamFiles(): Promise<ExamFileResponse[]> {
    const results = await this.examFileService.findExamFiles();
    return results.map((result) => new ExamFileResponse(result));
  }

  @Get(':id')
  @ApiOkResponse({ type: ExamFileResponse })
  async findExamFileById(@Param('id', ParseIntPipe) id: number): Promise<ExamFileResponse> {
    const result = await this.examFileService.findExamFileById(id);
    return new ExamFileResponse(result);
  }

  @Delete(':id')
  async deleteExamFile(@Param('id', ParseIntPipe) id: number): Promise<BaseMessageResponse> {
    await this.examFileService.deleteExamFile(id);
    return new BaseMessageResponse('ExamFile deleted successfully');
  }
}
