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

export type QuestionZodType = z.infer<typeof QuestionZodSchema>;

export const QuestionZodSchema = BaseZodSchema.extend({
  examInstanceId: ZodNumber,
  questionTypeId: ZodNumber,
  questionText: ZodString,
  questionNumber: ZodNumber,
  correctAnswerGrade: ZodNumber,
  wrongAnswerGrade: ZodNumber,
  hint: ZodStringNullable,
  showGrade: ZodBoolean,
});
