export type CreateQuestionServiceInput = {
  examInstanceId?: number;
  questionTypeId?: number;
  questionText?: string;
  questionNumber?: number;
  correctAnswerGrade?: number;
  wrongAnswerGrade?: number;
  hint?: string;
  showGrade?: boolean;
  trueFalseCorrectAnswer?: boolean;
};

export type UpdateQuestionServiceInput = {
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
