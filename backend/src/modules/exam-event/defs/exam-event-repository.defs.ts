export type CreateExamEventRepoInput = {
  examId?: number;
  examInstanceId?: number;
  startDate?: Date | string;
  endDate?: Date | string;
};

export type UpdateExamEventRepoInput = {
  id: number;
  examId?: number;
  examInstanceId?: number;
  startDate?: Date | string;
  endDate?: Date | string;
};
