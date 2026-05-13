import { z } from 'zod';

import {
  BaseZodSchema,
  ZodDateNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type SessionZodType = z.infer<typeof SessionZodSchema>;

export const SessionZodSchema = BaseZodSchema.extend({
  courseId: ZodNumberNullable,
  title: ZodStringNullable,
  date: ZodDateNullable,
  startTime: ZodDateNullable,
  endTime: ZodDateNullable,
  actualTime: ZodDateNullable,
  url: ZodStringNullable,
  sessionNumber: ZodNumberNullable,
});
