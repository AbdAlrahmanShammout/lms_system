import {
  CreateSessionExamEventRepoInput,
  UpdateSessionExamEventRepoInput,
} from '@/modules/session-exam-event/defs/session-exam-event-repository.defs';
import { SessionExamEventEntity } from '@/modules/session-exam-event/entity/session-exam-event.entity';

export abstract class SessionExamEventRepository {
  abstract create(input: CreateSessionExamEventRepoInput): Promise<SessionExamEventEntity>;

  abstract findAll(): Promise<SessionExamEventEntity[]>;

  abstract findById(id: number): Promise<SessionExamEventEntity | null>;

  abstract update(input: UpdateSessionExamEventRepoInput): Promise<SessionExamEventEntity>;

  abstract delete(id: number): Promise<void>;
}
