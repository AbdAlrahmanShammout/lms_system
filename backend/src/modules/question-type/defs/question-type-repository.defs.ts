export type CreateQuestionTypeRepoInput = {
  type: string;
  description?: string;
};

export type UpdateQuestionTypeRepoInput = {
  id: number;
  type?: string;
  description?: string;
};
