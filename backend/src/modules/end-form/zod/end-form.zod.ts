import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type EndFormZodType = z.infer<typeof EndFormZodSchema>;

export const EndFormZodSchema = BaseZodSchema.extend({
  examInstanceId: ZodNumberNullable,
  title: ZodStringNullable,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBooleanNullable,
  showCondition: ZodBooleanNullable,
  image: ZodStringNullable,
});
