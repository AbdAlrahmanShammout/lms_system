import { z } from 'zod';

import { BaseZodSchema, ZodNumber } from '@/common/base/base.zod';

export type SessionExamEventZodType = z.infer<typeof SessionExamEventZodSchema>;

export const SessionExamEventZodSchema = BaseZodSchema.extend({
  sessionId: ZodNumber,
  examEventId: ZodNumber,
});
