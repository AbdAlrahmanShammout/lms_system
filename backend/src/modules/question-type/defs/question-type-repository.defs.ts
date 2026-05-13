export type CreateQuestionTypeRepoInput = {
  type: string;
  hint?: string;
  description?: string;
};

export type UpdateQuestionTypeRepoInput = {
  id: number;
  type?: string;
  hint?: string;
  description?: string;
};
