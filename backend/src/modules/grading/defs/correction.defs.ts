export type CorrectionQuestionField = {
  id: number;
  field: string | null;
  isCorrect: boolean | null;
};

export type CorrectionAnswer = {
  answerId: number;
  questionId: number | null;
  questionText: string | null;
  selectedQuestionFieldId: number | null;
  selectedField: string | null;
  isSelectedFieldCorrect: boolean | null;
  correctFields: CorrectionQuestionField[];
  dueGrade: number | null;
  filePath: string | null;
};
