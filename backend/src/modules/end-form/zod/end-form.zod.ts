import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type EndFormZodType = z.infer<typeof EndFormZodSchema>;

export const EndFormZodSchema = BaseZodSchema.extend({
  title: ZodStringNullable,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBooleanNullable,
  showCondition: ZodBooleanNullable,
  image: ZodStringNullable,
});
