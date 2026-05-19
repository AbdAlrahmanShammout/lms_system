import { z } from 'zod';

import {
  BaseZodSchema,
  ZodNumber,
  ZodNumberNullable,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type ExamInstanceZodType = z.infer<typeof ExamInstanceZodSchema>;

export const ExamInstanceZodSchema = BaseZodSchema.extend({
  examId: ZodNumber,
  startFormId: ZodNumberNullable,
  endFormId: ZodNumberNullable,
  name: ZodString,
  description: ZodStringNullable,
});
