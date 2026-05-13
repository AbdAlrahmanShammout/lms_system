import {
  CreateLanguageRepoInput,
  UpdateLanguageRepoInput,
} from '@/modules/language/defs/language-repository.defs';
import { LanguageEntity } from '@/modules/language/entity/language.entity';

export abstract class LanguageRepository {
  abstract create(input: CreateLanguageRepoInput): Promise<LanguageEntity>;

  abstract findAll(): Promise<LanguageEntity[]>;

  abstract findById(id: number): Promise<LanguageEntity | null>;

  abstract update(input: UpdateLanguageRepoInput): Promise<LanguageEntity>;

  abstract delete(id: number): Promise<void>;
}
