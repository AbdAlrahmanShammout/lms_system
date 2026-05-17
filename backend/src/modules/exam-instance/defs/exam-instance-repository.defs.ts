export type CreateExamInstanceRepoInput = {
  examId?: number;
  startFormId?: number;
  endFormId?: number;
  name?: string;
  description?: string;
};

export type UpdateExamInstanceRepoInput = {
  id: number;
  examId?: number;
  startFormId?: number;
  endFormId?: number;
  name?: string;
  description?: string;
};
