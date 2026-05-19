/** Row returned when listing exam events currently available to trainees (time window includes now). */

export type StudentOpenExamEventRow = {
  id: number;

  examId: number;

  examInstanceId: number;

  startDate: Date;

  endDate: Date;

  examTitle: string | null;

  examCode: string | null;
};
