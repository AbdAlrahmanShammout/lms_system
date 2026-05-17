import { z } from 'zod';

import { BaseZodSchema, ZodNumberNullable, ZodStringNullable } from '@/common/base/base.zod';

export type ExamInstanceZodType = z.infer<typeof ExamInstanceZodSchema>;

export const ExamInstanceZodSchema = BaseZodSchema.extend({
  examId: ZodNumberNullable,
  startFormId: ZodNumberNullable,
  endFormId: ZodNumberNullable,
  name: ZodStringNullable,
  description: ZodStringNullable,
});
