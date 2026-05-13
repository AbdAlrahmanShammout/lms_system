export type CreateQuestionFieldRepoInput = {
  questionId?: number;
  field?: string;
  isCorrect?: boolean;
};

export type UpdateQuestionFieldRepoInput = {
  id: number;
  questionId?: number;
  field?: string;
  isCorrect?: boolean;
};
