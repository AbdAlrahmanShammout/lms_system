import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type StartFormZodType = z.infer<typeof StartFormZodSchema>;

export const StartFormZodSchema = BaseZodSchema.extend({
  examInstanceId: ZodNumberNullable,
  title: ZodStringNullable,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBooleanNullable,
  showCondition: ZodBooleanNullable,
  image: ZodStringNullable,
});
