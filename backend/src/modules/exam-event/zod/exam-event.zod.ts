import { z } from 'zod';

import { BaseZodSchema, ZodDateNullable, ZodNumberNullable } from '@/common/base/base.zod';

export type ExamEventZodType = z.infer<typeof ExamEventZodSchema>;

export const ExamEventZodSchema = BaseZodSchema.extend({
  examId: ZodNumberNullable,
  examInstanceId: ZodNumberNullable,
  startDate: ZodDateNullable,
  endDate: ZodDateNullable,
});
