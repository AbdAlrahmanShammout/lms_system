export type CreateQuestionFieldServiceInput = {
  questionId?: number;
  field?: string;
  isCorrect?: boolean;
};

export type UpdateQuestionFieldServiceInput = {
  id: number;
  questionId?: number;
  field?: string;
  isCorrect?: boolean;
};
