import { BaseEntity } from '@/common/base/base.entity';

export class AnswerEntity extends BaseEntity {
  assignmentUserId: number;

  questionId: number;

  questionFieldId: number;

  dueGrade: number;

  filePath: string;

  constructor(data: AnswerEntity) {
    super();
    Object.assign(this, data);
  }
}
