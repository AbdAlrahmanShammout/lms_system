export type CreateQuestionTypeServiceInput = {
  type: string;
  hint?: string;
  description?: string;
};

export type UpdateQuestionTypeServiceInput = {
  id: number;
  type?: string;
  hint?: string;
  description?: string;
};
