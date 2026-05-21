import { z } from 'zod';

import {
  BaseZodSchema,
  ZodNumber,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type ExamInstanceZodType = z.infer<typeof ExamInstanceZodSchema>;

export const ExamInstanceZodSchema = BaseZodSchema.extend({
  examId: ZodNumber,
  startFormId: ZodNumber,
  endFormId: ZodNumber,
  name: ZodString,
  description: ZodStringNullable,
});
