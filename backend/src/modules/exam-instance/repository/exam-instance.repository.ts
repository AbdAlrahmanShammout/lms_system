import {
  CreateExamInstanceRepoInput,
  UpdateExamInstanceRepoInput,
} from '@/modules/exam-instance/defs/exam-instance-repository.defs';
import { ExamInstanceEntity } from '@/modules/exam-instance/entity/exam-instance.entity';

export abstract class ExamInstanceRepository {
  abstract create(input: CreateExamInstanceRepoInput): Promise<ExamInstanceEntity>;

  abstract findAll(): Promise<ExamInstanceEntity[]>;

  abstract findById(id: number): Promise<ExamInstanceEntity | null>;

  abstract update(input: UpdateExamInstanceRepoInput): Promise<ExamInstanceEntity>;

  abstract delete(id: number): Promise<void>;
}
