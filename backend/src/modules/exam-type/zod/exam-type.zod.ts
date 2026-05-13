import { z } from 'zod';

import { BaseZodSchema, ZodStringNullable } from '@/common/base/base.zod';

export type ExamTypeZodType = z.infer<typeof ExamTypeZodSchema>;

export const ExamTypeZodSchema = BaseZodSchema.extend({
  name: ZodStringNullable,
  description: ZodStringNullable,
});
