import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type StartFormZodType = z.infer<typeof StartFormZodSchema>;

export const StartFormZodSchema = BaseZodSchema.extend({
  title: ZodStringNullable,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBooleanNullable,
  showCondition: ZodBooleanNullable,
  image: ZodStringNullable,
});
