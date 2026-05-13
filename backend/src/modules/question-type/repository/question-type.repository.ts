import {
  CreateQuestionTypeRepoInput,
  UpdateQuestionTypeRepoInput,
} from '@/modules/question-type/defs/question-type-repository.defs';
import { QuestionTypeEntity } from '@/modules/question-type/entity/question-type.entity';

export abstract class QuestionTypeRepository {
  abstract create(input: CreateQuestionTypeRepoInput): Promise<QuestionTypeEntity>;

  abstract findAll(): Promise<QuestionTypeEntity[]>;

  abstract findById(id: number): Promise<QuestionTypeEntity | null>;

  abstract update(input: UpdateQuestionTypeRepoInput): Promise<QuestionTypeEntity>;

  abstract delete(id: number): Promise<void>;
}
