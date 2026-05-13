import {
  CreateStartFormRepoInput,
  UpdateStartFormRepoInput,
} from '@/modules/start-form/defs/start-form-repository.defs';
import { StartFormEntity } from '@/modules/start-form/entity/start-form.entity';

export abstract class StartFormRepository {
  abstract create(input: CreateStartFormRepoInput): Promise<StartFormEntity>;

  abstract findAll(): Promise<StartFormEntity[]>;

  abstract findById(id: number): Promise<StartFormEntity | null>;

  abstract update(input: UpdateStartFormRepoInput): Promise<StartFormEntity>;

  abstract delete(id: number): Promise<void>;
}
