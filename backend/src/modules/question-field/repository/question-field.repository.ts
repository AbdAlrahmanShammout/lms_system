import {
  CreateQuestionFieldRepoInput,
  UpdateQuestionFieldRepoInput,
} from '@/modules/question-field/defs/question-field-repository.defs';
import { QuestionFieldEntity } from '@/modules/question-field/entity/question-field.entity';

export abstract class QuestionFieldRepository {
  abstract create(input: CreateQuestionFieldRepoInput): Promise<QuestionFieldEntity>;

  abstract findAll(): Promise<QuestionFieldEntity[]>;

  abstract findById(id: number): Promise<QuestionFieldEntity | null>;

  abstract update(input: UpdateQuestionFieldRepoInput): Promise<QuestionFieldEntity>;

  abstract delete(id: number): Promise<void>;
}
