import { z } from 'zod';

import { BaseZodSchema, ZodString, ZodStringNullable } from '@/common/base/base.zod';

export type ExamTypeZodType = z.infer<typeof ExamTypeZodSchema>;

export const ExamTypeZodSchema = BaseZodSchema.extend({
  name: ZodString,
  description: ZodStringNullable,
});
