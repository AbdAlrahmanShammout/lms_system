import { z } from 'zod';

import { BaseZodSchema, ZodString, ZodStringNullable } from '@/common/base/base.zod';

export type QuestionTypeZodType = z.infer<typeof QuestionTypeZodSchema>;

export const QuestionTypeZodSchema = BaseZodSchema.extend({
  type: ZodString,
  description: ZodStringNullable,
});
