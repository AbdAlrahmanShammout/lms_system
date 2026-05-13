import { z } from 'zod';

import { BaseZodSchema, ZodStringNullable } from '@/common/base/base.zod';

export type LanguageZodType = z.infer<typeof LanguageZodSchema>;

export const LanguageZodSchema = BaseZodSchema.extend({
  name: ZodStringNullable,
  description: ZodStringNullable,
});
