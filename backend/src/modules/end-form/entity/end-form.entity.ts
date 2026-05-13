import { BaseEntity } from '@/common/base/base.entity';
import { EndFormZodType } from '@/modules/end-form/zod/end-form.zod';

export class EndFormEntity extends BaseEntity {
  examInstanceId: number | null;

  title: string | null;

  subTitle: string | null;

  description: string | null;

  showConfiguration: boolean | null;

  showCondition: boolean | null;

  image: string | null;

  constructor(data: EndFormZodType) {
    super();
    Object.assign(this, data);
  }
}
