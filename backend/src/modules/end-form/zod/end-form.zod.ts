import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBoolean,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type EndFormZodType = z.infer<typeof EndFormZodSchema>;

export const EndFormZodSchema = BaseZodSchema.extend({
  title: ZodString,
  subTitle: ZodStringNullable,
  description: ZodStringNullable,
  showConfiguration: ZodBoolean,
  showCondition: ZodBoolean,
  image: ZodStringNullable,
});
