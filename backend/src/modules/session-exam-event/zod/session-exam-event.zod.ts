import { z } from 'zod';

import { BaseZodSchema, ZodNumberNullable } from '@/common/base/base.zod';

export type SessionExamEventZodType = z.infer<typeof SessionExamEventZodSchema>;

export const SessionExamEventZodSchema = BaseZodSchema.extend({
  sessionId: ZodNumberNullable,
  examEventId: ZodNumberNullable,
});
