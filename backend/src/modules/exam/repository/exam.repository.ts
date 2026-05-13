import { CreateExamRepoInput, UpdateExamRepoInput } from '@/modules/exam/defs/exam-repository.defs';
import { ExamEntity } from '@/modules/exam/entity/exam.entity';

export abstract class ExamRepository {
  abstract create(input: CreateExamRepoInput): Promise<ExamEntity>;

  abstract findAll(): Promise<ExamEntity[]>;

  abstract findById(id: number): Promise<ExamEntity | null>;

  abstract update(input: UpdateExamRepoInput): Promise<ExamEntity>;

  abstract delete(id: number): Promise<void>;
}
