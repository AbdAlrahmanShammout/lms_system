import { ApiProperty } from '@nestjs/swagger';

import { StudentOpenExamEventRow } from '@/modules/exam-event/defs/student-open-exam-event.defs';

export class StudentOpenExamEventResponse {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false })
  examId: number | null;

  @ApiProperty({ required: false })
  examInstanceId: number | null;

  @ApiProperty({ required: false })
  startDate: Date | null;

  @ApiProperty({ required: false })
  endDate: Date | null;

  @ApiProperty({ required: false })
  examTitle: string | null;

  @ApiProperty({ required: false })
  examCode: string | null;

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
