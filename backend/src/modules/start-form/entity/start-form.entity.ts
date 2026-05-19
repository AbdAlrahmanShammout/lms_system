import { BaseEntity } from '@/common/base/base.entity';
import { StartFormZodType } from '@/modules/start-form/zod/start-form.zod';

export class StartFormEntity extends BaseEntity {
  title: string;

  subTitle: string | null;

  description: string | null;

  showConfiguration: boolean;

  showCondition: boolean;

  image: string | null;

  constructor(data: StartFormZodType) {
    super();
    Object.assign(this, data);
  }
}
