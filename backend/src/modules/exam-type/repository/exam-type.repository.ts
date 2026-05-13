import {
  CreateExamTypeRepoInput,
  UpdateExamTypeRepoInput,
} from '@/modules/exam-type/defs/exam-type-repository.defs';
import { ExamTypeEntity } from '@/modules/exam-type/entity/exam-type.entity';

export abstract class ExamTypeRepository {
  abstract create(input: CreateExamTypeRepoInput): Promise<ExamTypeEntity>;

  abstract findAll(): Promise<ExamTypeEntity[]>;

  abstract findById(id: number): Promise<ExamTypeEntity | null>;

  abstract update(input: UpdateExamTypeRepoInput): Promise<ExamTypeEntity>;

  abstract delete(id: number): Promise<void>;
}
