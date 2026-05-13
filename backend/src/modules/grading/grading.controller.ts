import { Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { Roles } from '@/common/decorators/route/roles.decorator';
import { LoggedInUser } from '@/common/decorators/requests/logged-in-user.decorator';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { AssignmentUserResponse } from '@/modules/assignment-user/dto/response/assignment-user.response';
import { CorrectionAnswerResponse } from '@/modules/grading/dto/response/correction-answer.response';
import { GradingService } from '@/modules/grading/grading.service';
import { UserEntity } from '@/modules/user/entity/user.entity';
import { UserRole } from '@/modules/user/enum/general.enum';

@ApiTags('grading')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('grading')
export class GradingController {
  constructor(private readonly gradingService: GradingService) {}

  @Post('assignments/:assignmentUserId/calculate')
  @Roles(UserRole.SUPER_ADMIN)
  @ApiOkResponse({ type: AssignmentUserResponse })
  async calculateAssignmentGrade(
    @Param('assignmentUserId', ParseIntPipe) assignmentUserId: number,
  ): Promise<AssignmentUserResponse> {
    const result = await this.gradingService.calculateAssignmentGrade(assignmentUserId);
    return new AssignmentUserResponse(result);
  }

  @Get('assignments/:assignmentUserId/result')
  @Roles(UserRole.SUPER_ADMIN, UserRole.STUDENT)
  @ApiOkResponse({ type: AssignmentUserResponse })
  async findAssignmentResult(
    @Param('assignmentUserId', ParseIntPipe) assignmentUserId: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<AssignmentUserResponse> {
    const result = await this.gradingService.findAssignmentResult(assignmentUserId, user);
    return new AssignmentUserResponse(result);
  }

  @Get('assignments/:assignmentUserId/correction')
  @Roles(UserRole.SUPER_ADMIN, UserRole.STUDENT)
  @ApiOkResponse({ type: [CorrectionAnswerResponse] })
  async findCorrection(
    @Param('assignmentUserId', ParseIntPipe) assignmentUserId: number,
    @LoggedInUser() user: UserEntity,
  ): Promise<CorrectionAnswerResponse[]> {
    const result = await this.gradingService.findCorrection(assignmentUserId, user);
    return result.map((answer) => new CorrectionAnswerResponse(answer));
  }
}
