/** Row returned when listing exam events currently available to trainees (time window includes now). */

export type StudentOpenExamEventRow = {
  id: number;

  examId: number | null;

  examInstanceId: number | null;

  startDate: Date | null;

  endDate: Date | null;

  examTitle: string | null;

  examCode: string | null;
};
