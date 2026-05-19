import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBoolean,
  ZodBooleanNullable,
  ZodNumber,
  ZodNumberNullable,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type QuestionFieldZodType = z.infer<typeof QuestionFieldZodSchema>;

export const QuestionFieldZodSchema = BaseZodSchema.extend({
  questionId: ZodNumber,
  field: ZodString,
  isCorrect: ZodBoolean,
});
