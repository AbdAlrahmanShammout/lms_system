export type ExamPaperChoice = {
  id: number;
  choiceText: string;
};

export type ExamPaperQuestion = {
  id: number;
  questionText: string;
  questionNumber: number;
  questionTypeId: number;
  choices: ExamPaperChoice[];
};

export type ExamPaperData = {
  assignmentUserId: number;
  assignmentStatus: string;
  assignmentStartTime: Date;
  examTitle: string;
  examTimeMinutes: number;
  examEventStartDate: Date;
  examEventEndDate: Date;
  questions: ExamPaperQuestion[];
};
