export type CreateExamTypeServiceInput = {
  name: string;
  description?: string;
};

export type UpdateExamTypeServiceInput = {
  id: number;
  name?: string;
  description?: string;
};
