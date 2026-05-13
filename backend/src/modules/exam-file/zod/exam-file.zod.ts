import { z } from 'zod';

import { BaseZodSchema, ZodNumberNullable, ZodStringNullable } from '@/common/base/base.zod';

export type ExamFileZodType = z.infer<typeof ExamFileZodSchema>;

export const ExamFileZodSchema = BaseZodSchema.extend({
  examId: ZodNumberNullable,
  path: ZodStringNullable,
});
