import {
  Body,
  Controller,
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

import { Roles } from '@/common/decorators/route/roles.decorator';
import { LoggedInUser } from '@/common/decorators/requests/logged-in-user.decorator';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { InputValidationPipe } from '@/common/pipes/input-validation.pipe';
import { AnswerService } from '@/modules/answer/answer.service';
import { SubmitFieldAnswerDto } from '@/modules/answer/dto/request/submit-field-answer.dto';
import { UploadAnswerFileDto } from '@/modules/answer/dto/request/upload-answer-file.dto';
import { AnswerResponse } from '@/modules/answer/dto/response/answer.response';
import { UserEntity } from '@/modules/user/entity/user.entity';
import { UserRole } from '@/modules/user/enum/general.enum';
import { StorageService } from '@/providers/storage/storage.service';

@ApiTags('answers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.STUDENT)
@Controller('answers')
export class AnswerController {
  constructor(
    private readonly answerService: AnswerService,
    private readonly storageService: StorageService,
  ) {}

  @Post('field')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: AnswerResponse })
  async submitFieldAnswer(
    @Body() input: SubmitFieldAnswerDto,
    @LoggedInUser() user: UserEntity,
  ): Promise<AnswerResponse> {
    const result = await this.answerService.submitFieldAnswer({ ...input, traineeId: user.id });
    return new AnswerResponse(result);
  }

  @Post('file')
  @UseInterceptors(FileInterceptor('file'))
  @UsePipes(new InputValidationPipe())
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        assignmentUserId: { type: 'number' },
        questionId: { type: 'number' },
        questionFieldId: { type: 'number' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOkResponse({ type: AnswerResponse })
  async submitFileAnswer(
    @Body() input: UploadAnswerFileDto,
    @UploadedFile() file: Express.Multer.File,
    @LoggedInUser() user: UserEntity,
  ): Promise<AnswerResponse> {
    const storedFile = await this.storageService.saveExamAsset(file, 'answer-files');
    const result = await this.answerService.submitFileAnswer({
      assignmentUserId: Number(input.assignmentUserId),
      questionId: Number(input.questionId),
      questionFieldId: Number(input.questionFieldId),
      filePath: storedFile.path,
      traineeId: user.id,
    });
    return new AnswerResponse(result);
  }

  @Get('assignment/:assignmentUserId')
  @ApiOkResponse({ type: [AnswerResponse] })
  async findAnswersForAssignment(
    @Param('assignmentUserId', ParseIntPipe) assignmentUserId: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<AnswerResponse[]> {
    const results = await this.answerService.findAnswersForAssignment(assignmentUserId, user.id);
    return results.map((result) => new AnswerResponse(result));
  }
}
