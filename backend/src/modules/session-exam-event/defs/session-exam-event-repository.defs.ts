export type CreateSessionExamEventRepoInput = {
  sessionId?: number;
  examEventId?: number;
};

export type UpdateSessionExamEventRepoInput = {
  id: number;
  sessionId?: number;
  examEventId?: number;
};
