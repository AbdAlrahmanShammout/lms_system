import { z } from 'zod';

import { BaseZodSchema, ZodStringNullable } from '@/common/base/base.zod';

export type QuestionTypeZodType = z.infer<typeof QuestionTypeZodSchema>;

export const QuestionTypeZodSchema = BaseZodSchema.extend({
  type: ZodStringNullable,
  hint: ZodStringNullable,
  description: ZodStringNullable,
});
