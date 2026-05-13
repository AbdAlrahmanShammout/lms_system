import { z } from 'zod';

import { BaseZodSchema, ZodNumberNullable, ZodStringNullable } from '@/common/base/base.zod';

export type QuestionFileZodType = z.infer<typeof QuestionFileZodSchema>;

export const QuestionFileZodSchema = BaseZodSchema.extend({
  questionId: ZodNumberNullable,
  path: ZodStringNullable,
});
