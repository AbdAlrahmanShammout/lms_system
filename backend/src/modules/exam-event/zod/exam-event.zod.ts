import { z } from 'zod';

import { BaseZodSchema, ZodDate, ZodNumber } from '@/common/base/base.zod';

export type ExamEventZodType = z.infer<typeof ExamEventZodSchema>;

export const ExamEventZodSchema = BaseZodSchema.extend({
  examId: ZodNumber,
  examInstanceId: ZodNumber,
  startDate: ZodDate,
  endDate: ZodDate,
});
