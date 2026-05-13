import { ApiProperty } from '@nestjs/swagger';

import { ExamPaperData } from '@/modules/assignment-user/defs/exam-paper.defs';
import { ExamPaperQuestionResponse } from '@/modules/assignment-user/dto/response/exam-paper-question.response';

export class ExamPaperResponse {
  @ApiProperty()
  assignmentUserId: number;

  @ApiProperty({ required: false })
  assignmentStatus: string | null;

  @ApiProperty({ required: false })
  assignmentStartTime: Date | null;

  @ApiProperty({ required: false })
  examTitle: string | null;

  @ApiProperty({ required: false })
  examTimeMinutes: number | null;

  @ApiProperty({ required: false })
  examEventStartDate: Date | null;

  @ApiProperty({ required: false })
  examEventEndDate: Date | null;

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
