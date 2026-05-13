import { BaseEntity } from '@/common/base/base.entity';
import { StartFormZodType } from '@/modules/start-form/zod/start-form.zod';

export class StartFormEntity extends BaseEntity {
  examInstanceId: number | null;

  title: string | null;

  subTitle: string | null;

  description: string | null;

  showConfiguration: boolean | null;

  showCondition: boolean | null;

  image: string | null;

  constructor(data: StartFormZodType) {
    super();
    Object.assign(this, data);
  }
}
