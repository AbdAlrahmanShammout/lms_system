import { CreateExamFileRepoInput } from '@/modules/exam-file/defs/exam-file-repository.defs';
import { ExamFileEntity } from '@/modules/exam-file/entity/exam-file.entity';

export abstract class ExamFileRepository {
  abstract create(input: CreateExamFileRepoInput): Promise<ExamFileEntity>;

  abstract findAll(): Promise<ExamFileEntity[]>;

  abstract findById(id: number): Promise<ExamFileEntity | null>;

  abstract delete(id: number): Promise<void>;
}
