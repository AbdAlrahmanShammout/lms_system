import { ApiProperty } from '@nestjs/swagger';

import { StudentOpenExamEventRow } from '@/modules/exam-event/defs/student-open-exam-event.defs';

export class StudentOpenExamEventResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  examId: number;

  @ApiProperty()
  examInstanceId: number;

  @ApiProperty()
  startDate: Date;

  @ApiProperty()
  endDate: Date;

  @ApiProperty()
  examTitle: string;

  @ApiProperty()
  examCode: string;

  constructor(data: StudentOpenExamEventRow) {
    this.id = data.id;
    this.examId = data.examId;
    this.examInstanceId = data.examInstanceId;
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.examTitle = data.examTitle;
    this.examCode = data.examCode;
  }
}
