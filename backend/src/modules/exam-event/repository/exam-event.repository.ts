import {
  CreateExamEventRepoInput,
  UpdateExamEventRepoInput,
} from '@/modules/exam-event/defs/exam-event-repository.defs';
import { StudentOpenExamEventRow } from '@/modules/exam-event/defs/student-open-exam-event.defs';
import { ExamEventEntity } from '@/modules/exam-event/entity/exam-event.entity';

export abstract class ExamEventRepository {
  abstract create(input: CreateExamEventRepoInput): Promise<ExamEventEntity>;

  abstract findAll(): Promise<ExamEventEntity[]>;

  abstract findById(id: number): Promise<ExamEventEntity | null>;

  abstract findOpenExamEventsWithExam(now: Date): Promise<StudentOpenExamEventRow[]>;

  abstract update(input: UpdateExamEventRepoInput): Promise<ExamEventEntity>;

  abstract delete(id: number): Promise<void>;
}
