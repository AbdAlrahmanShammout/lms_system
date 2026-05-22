import { z } from 'zod';

import { BaseZodSchema, ZodString, ZodStringNullable } from '@/common/base/base.zod';

export type LanguageZodType = z.infer<typeof LanguageZodSchema>;

export const LanguageZodSchema = BaseZodSchema.extend({
  name: ZodString,
  description: ZodStringNullable,
});
