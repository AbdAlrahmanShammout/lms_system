import {
  CreateQuestionRepoInput,
  UpdateQuestionRepoInput,
} from '@/modules/question/defs/question-repository.defs';
import { QuestionEntity } from '@/modules/question/entity/question.entity';

export abstract class QuestionRepository {
  abstract create(input: CreateQuestionRepoInput): Promise<QuestionEntity>;

  abstract findAll(): Promise<QuestionEntity[]>;

  abstract findById(id: number): Promise<QuestionEntity | null>;

  abstract update(input: UpdateQuestionRepoInput): Promise<QuestionEntity>;

  abstract delete(id: number): Promise<void>;
}
