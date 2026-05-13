export type CreateExamTypeRepoInput = {
  name: string;
  description?: string;
};

export type UpdateExamTypeRepoInput = {
  id: number;
  name?: string;
  description?: string;
};
