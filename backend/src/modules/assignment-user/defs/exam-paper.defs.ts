export type ExamPaperChoice = {
  id: number;
  choiceText: string | null;
};

export type ExamPaperQuestion = {
  id: number;
  questionText: string | null;
  questionNumber: number | null;
  questionTypeId: number | null;
  choices: ExamPaperChoice[];
};

export type ExamPaperData = {
  assignmentUserId: number;
  assignmentStatus: string | null;
  assignmentStartTime: Date | null;
  examTitle: string | null;
  examTimeMinutes: number | null;
  examEventStartDate: Date | null;
  examEventEndDate: Date | null;
  questions: ExamPaperQuestion[];
};
