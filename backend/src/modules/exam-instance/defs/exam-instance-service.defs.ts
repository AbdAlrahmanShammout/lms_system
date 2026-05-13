export type CreateExamInstanceServiceInput = {
  examId?: number;
  name?: string;
  description?: string;
};

export type UpdateExamInstanceServiceInput = {
  id: number;
  examId?: number;
  name?: string;
  description?: string;
};
