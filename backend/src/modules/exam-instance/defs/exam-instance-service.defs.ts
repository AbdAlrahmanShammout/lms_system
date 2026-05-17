export type CreateExamInstanceServiceInput = {
  examId?: number;
  startFormId?: number;
  endFormId?: number;
  name?: string;
  description?: string;
};

export type UpdateExamInstanceServiceInput = {
  id: number;
  examId?: number;
  startFormId?: number;
  endFormId?: number;
  name?: string;
  description?: string;
};
