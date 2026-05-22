import { z } from 'zod';

import { BaseZodSchema, ZodNumber, ZodString } from '@/common/base/base.zod';

export type ExamFileZodType = z.infer<typeof ExamFileZodSchema>;

export const ExamFileZodSchema = BaseZodSchema.extend({
  examId: ZodNumber,
  path: ZodString,
});
