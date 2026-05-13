import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { Roles } from '@/common/decorators/route/roles.decorator';
import { LoggedInUser } from '@/common/decorators/requests/logged-in-user.decorator';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { InputValidationPipe } from '@/common/pipes/input-validation.pipe';
import { AssignmentUserService } from '@/modules/assignment-user/assignment-user.service';
import { StartAssignmentDto } from '@/modules/assignment-user/dto/request/start-assignment.dto';
import { AssignmentUserResponse } from '@/modules/assignment-user/dto/response/assignment-user.response';
import { ExamPaperResponse } from '@/modules/assignment-user/dto/response/exam-paper.response';
import { UserEntity } from '@/modules/user/entity/user.entity';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('assignments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.STUDENT)
@Controller('assignments')
export class AssignmentUserController {
  constructor(private readonly assignmentUserService: AssignmentUserService) {}

  @Post('start')
  @UsePipes(new InputValidationPipe())
  @ApiOkResponse({ type: AssignmentUserResponse })
  async startAssignment(
    @Body() input: StartAssignmentDto,
    @LoggedInUser() user: UserEntity,
  ): Promise<AssignmentUserResponse> {
    const result = await this.assignmentUserService.startAssignment(input.examEventId, user.id);
    return new AssignmentUserResponse(result);
  }

  @Get('me')
  @ApiOkResponse({ type: [AssignmentUserResponse] })
  async findMyAssignments(@LoggedInUser() user: UserEntity): Promise<AssignmentUserResponse[]> {
    const results = await this.assignmentUserService.findAssignmentsByTrainee(user.id);
    return results.map((result) => new AssignmentUserResponse(result));
  }

  @Get(':id/paper')
  @ApiOkResponse({ type: ExamPaperResponse })
  async getExamPaper(
    @Param('id', ParseIntPipe) id: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<ExamPaperResponse> {
    const result = await this.assignmentUserService.getExamPaperForTrainee(id, user.id);
    return new ExamPaperResponse(result);
  }

  @Get(':id')
  @ApiOkResponse({ type: AssignmentUserResponse })
  async findMyAssignment(
    @Param('id', ParseIntPipe) id: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<AssignmentUserResponse> {
    const result = await this.assignmentUserService.findAssignmentForTrainee(id, user.id);
    return new AssignmentUserResponse(result);
  }

  @Post(':id/submit')
  @ApiOkResponse({ type: AssignmentUserResponse })
  async submitAssignment(
    @Param('id', ParseIntPipe) id: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<AssignmentUserResponse> {
    const result = await this.assignmentUserService.submitAssignment(id, user.id);
    return new AssignmentUserResponse(result);
  }
}
