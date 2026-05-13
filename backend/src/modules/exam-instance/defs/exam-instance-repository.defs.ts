export type CreateExamInstanceRepoInput = {
  examId?: number;
  name?: string;
  description?: string;
};

export type UpdateExamInstanceRepoInput = {
  id: number;
  examId?: number;
  name?: string;
  description?: string;
};
