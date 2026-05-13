import {
  CreateEndFormRepoInput,
  UpdateEndFormRepoInput,
} from '@/modules/end-form/defs/end-form-repository.defs';
import { EndFormEntity } from '@/modules/end-form/entity/end-form.entity';

export abstract class EndFormRepository {
  abstract create(input: CreateEndFormRepoInput): Promise<EndFormEntity>;

  abstract findAll(): Promise<EndFormEntity[]>;

  abstract findById(id: number): Promise<EndFormEntity | null>;

  abstract update(input: UpdateEndFormRepoInput): Promise<EndFormEntity>;

  abstract delete(id: number): Promise<void>;
}
