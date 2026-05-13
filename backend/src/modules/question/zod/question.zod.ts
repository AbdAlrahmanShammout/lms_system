import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type QuestionZodType = z.infer<typeof QuestionZodSchema>;

export const QuestionZodSchema = BaseZodSchema.extend({
  examInstanceId: ZodNumberNullable,
  questionTypeId: ZodNumberNullable,
  questionText: ZodStringNullable,
  questionNumber: ZodNumberNullable,
  correctAnswerGrade: ZodNumberNullable,
  wrongAnswerGrade: ZodNumberNullable,
  hint: ZodStringNullable,
  showGrade: ZodBooleanNullable,
});
