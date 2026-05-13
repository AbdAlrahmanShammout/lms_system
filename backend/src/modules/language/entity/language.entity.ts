import { BaseEntity } from '@/common/base/base.entity';
import { LanguageZodType } from '@/modules/language/zod/language.zod';

export class LanguageEntity extends BaseEntity {
  name: string | null;

  description: string | null;

  constructor(data: LanguageZodType) {
    super();
    Object.assign(this, data);
  }
}
