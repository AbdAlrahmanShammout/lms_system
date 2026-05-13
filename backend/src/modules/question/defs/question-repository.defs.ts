export type CreateQuestionRepoInput = {
  examInstanceId?: number;
  questionTypeId?: number;
  questionText?: string;
  questionNumber?: number;
  correctAnswerGrade?: number;
  wrongAnswerGrade?: number;
  hint?: string;
  showGrade?: boolean;
};

export type UpdateQuestionRepoInput = {
  id: number;
  examInstanceId?: number;
  questionTypeId?: number;
  questionText?: string;
  questionNumber?: number;
  correctAnswerGrade?: number;
  wrongAnswerGrade?: number;
  hint?: string;
  showGrade?: boolean;
};
