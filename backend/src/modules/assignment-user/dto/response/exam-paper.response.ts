import { ApiProperty } from '@nestjs/swagger';

import { ExamPaperData } from '@/modules/assignment-user/defs/exam-paper.defs';
import { ExamPaperQuestionResponse } from '@/modules/assignment-user/dto/response/exam-paper-question.response';

export class ExamPaperResponse {
  @ApiProperty()
  assignmentUserId: number;

  @ApiProperty()
  assignmentStatus: string;

  @ApiProperty()
  assignmentStartTime: Date;

  @ApiProperty()
  examTitle: string;

  @ApiProperty()
  examTimeMinutes: number;

  @ApiProperty()
  examEventStartDate: Date;

  @ApiProperty()
  examEventEndDate: Date;

  @ApiProperty({ type: [ExamPaperQuestionResponse] })
  questions: ExamPaperQuestionResponse[];

  constructor(data: ExamPaperData) {
    this.assignmentUserId = data.assignmentUserId;
    this.assignmentStatus = data.assignmentStatus;
    this.assignmentStartTime = data.assignmentStartTime;
    this.examTitle = data.examTitle;
    this.examTimeMinutes = data.examTimeMinutes;
    this.examEventStartDate = data.examEventStartDate;
    this.examEventEndDate = data.examEventEndDate;
    this.questions = data.questions.map((question) => new ExamPaperQuestionResponse(question));
  }
}
