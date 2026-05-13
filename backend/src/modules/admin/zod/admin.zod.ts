import { z } from 'zod';

import { BaseZodSchema, ZodNumber } from '@/common/base/base.zod';

export type AdminZodType = z.infer<typeof AdminZodSchema>;

export const AdminZodSchema = BaseZodSchema.extend({
  accountId: ZodNumber,
});
