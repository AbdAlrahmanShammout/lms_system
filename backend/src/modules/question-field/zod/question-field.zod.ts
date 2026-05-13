import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type QuestionFieldZodType = z.infer<typeof QuestionFieldZodSchema>;

export const QuestionFieldZodSchema = BaseZodSchema.extend({
  questionId: ZodNumberNullable,
  field: ZodStringNullable,
  isCorrect: ZodBooleanNullable,
});
