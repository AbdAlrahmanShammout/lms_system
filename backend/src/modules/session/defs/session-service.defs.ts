export type CreateSessionServiceInput = {
  courseId?: number;
  title?: string;
  date?: Date | string;
  startTime?: Date | string;
  endTime?: Date | string;
  actualTime?: Date | string;
  url?: string;
  sessionNumber?: number;
};

export type UpdateSessionServiceInput = {
  id: number;
  courseId?: number;
  title?: string;
  date?: Date | string;
  startTime?: Date | string;
  endTime?: Date | string;
  actualTime?: Date | string;
  url?: string;
  sessionNumber?: number;
};
