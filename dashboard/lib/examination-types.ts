export type StudentOpenExamEventApi = {
  id: number;
  examId: number | null;
  examInstanceId: number | null;
  startDate: string | null;
  endDate: string | null;
  examTitle: string | null;
  examCode: string | null;
};

export type AssignmentUserApi = {
  id: number;
  examEventId: number | null;
  traineeId: number | null;
  startTime: string | null;
  endTime: string | null;
  correctAnswersCount: number | null;
  wrongAnswersCount: number | null;
  grade: number | null;
  status: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type ExamPaperChoiceApi = {
  id: number;
  choiceText: string | null;
};

export type ExamPaperQuestionApi = {
  id: number;
  questionText: string | null;
  questionNumber: number | null;
  questionTypeId: number | null;
  choices: ExamPaperChoiceApi[];
};

export type ExamPaperApi = {
  assignmentUserId: number;
  assignmentStatus: string | null;
  assignmentStartTime: string | null;
  examTitle: string | null;
  examTimeMinutes: number | null;
  examEventStartDate: string | null;
  examEventEndDate: string | null;
  questions: ExamPaperQuestionApi[];
};

export type AnswerApi = {
  id: number;
  assignmentUserId: number | null;
  questionId: number | null;
  questionFieldId: number | null;
  dueGrade: number | null;
  filePath: string | null;
};

export type CorrectionQuestionFieldApi = {
  id: number;
  field: string | null;
  isCorrect: boolean | null;
};

export type CorrectionAnswerApi = {
  answerId: number;
  questionId: number | null;
  questionText: string | null;
  selectedQuestionFieldId: number | null;
  selectedField: string | null;
  isSelectedFieldCorrect: boolean | null;
  correctFields: CorrectionQuestionFieldApi[];
  dueGrade: number | null;
  filePath: string | null;
};
