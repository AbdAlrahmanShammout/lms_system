import { BaseEntity } from '@/common/base/base.entity';
import { EndFormZodType } from '@/modules/end-form/zod/end-form.zod';

export class EndFormEntity extends BaseEntity {
  title: string;

  subTitle: string | null;

  description: string | null;

  showConfiguration: boolean;

  showCondition: boolean;

  image: string | null;

  constructor(data: EndFormZodType) {
    super();
    Object.assign(this, data);
  }
}
