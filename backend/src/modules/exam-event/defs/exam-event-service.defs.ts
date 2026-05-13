export type CreateExamEventServiceInput = {
  examId?: number;
  examInstanceId?: number;
  startDate?: Date | string;
  endDate?: Date | string;
};

export type UpdateExamEventServiceInput = {
  id: number;
  examId?: number;
  examInstanceId?: number;
  startDate?: Date | string;
  endDate?: Date | string;
};
