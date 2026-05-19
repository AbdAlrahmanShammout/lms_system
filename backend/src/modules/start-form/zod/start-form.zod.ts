import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBoolean,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type StartFormZodType = z.infer<typeof StartFormZodSchema>;

export const StartFormZodSchema = BaseZodSchema.extend({
  title: ZodString,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBoolean,
  showCondition: ZodBoolean,
  image: ZodStringNullable,
});
