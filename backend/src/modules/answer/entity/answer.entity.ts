import { BaseEntity } from '@/common/base/base.entity';

export class AnswerEntity extends BaseEntity {
  assignmentUserId: number | null;

  questionId: number | null;

  questionFieldId: number | null;

  dueGrade: number | null;

  filePath: string | null;

  constructor(data: AnswerEntity) {
    super();
    Object.assign(this, data);
  }
}
