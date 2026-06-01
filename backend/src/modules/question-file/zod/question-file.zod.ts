import { z } from 'zod';

import { BaseZodSchema, ZodNumber, ZodString } from '@/common/base/base.zod';

export type QuestionFileZodType = z.infer<typeof QuestionFileZodSchema>;

export const QuestionFileZodSchema = BaseZodSchema.extend({
  questionId: ZodNumber,
  path: ZodString,
});
