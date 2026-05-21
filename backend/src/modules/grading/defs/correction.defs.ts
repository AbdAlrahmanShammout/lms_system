export type CorrectionQuestionField = {
  id: number;
  field: string;
  isCorrect: boolean;
};

export type CorrectionAnswer = {
  answerId: number;
  questionId: number;
  questionText: string;
  selectedQuestionFieldId: number;
  selectedField: string;
  isSelectedFieldCorrect: boolean;
  correctFields: CorrectionQuestionField[];
  dueGrade: number;
  filePath: string;
};
