export type CreateQuestionTypeServiceInput = {
  type: string;
  description?: string;
};

export type UpdateQuestionTypeServiceInput = {
  id: number;
  type?: string;
  description?: string;
};
