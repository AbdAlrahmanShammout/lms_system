import { CreateQuestionFileRepoInput } from '@/modules/question-file/defs/question-file-repository.defs';
import { QuestionFileEntity } from '@/modules/question-file/entity/question-file.entity';

export abstract class QuestionFileRepository {
  abstract create(input: CreateQuestionFileRepoInput): Promise<QuestionFileEntity>;

  abstract findAll(): Promise<QuestionFileEntity[]>;

  abstract findById(id: number): Promise<QuestionFileEntity | null>;

  abstract delete(id: number): Promise<void>;
}
