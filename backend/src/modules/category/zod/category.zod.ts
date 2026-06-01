import { z } from 'zod';

import { BaseZodSchema, ZodString } from '@/common/base/base.zod';

export type CategoryZodType = z.infer<typeof CategoryZodSchema>;

export const CategoryZodSchema = BaseZodSchema.extend({
  title: ZodString,
});
