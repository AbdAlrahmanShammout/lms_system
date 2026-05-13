import {
  CreateSessionRepoInput,
  UpdateSessionRepoInput,
} from '@/modules/session/defs/session-repository.defs';
import { SessionEntity } from '@/modules/session/entity/session.entity';

export abstract class SessionRepository {
  abstract create(input: CreateSessionRepoInput): Promise<SessionEntity>;

  abstract findAll(): Promise<SessionEntity[]>;

  abstract findById(id: number): Promise<SessionEntity | null>;

  abstract update(input: UpdateSessionRepoInput): Promise<SessionEntity>;

  abstract delete(id: number): Promise<void>;
}
