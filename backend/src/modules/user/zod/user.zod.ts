import { Role } from '@prisma/client';
import { z } from 'zod';

import {
  BaseZodSchema,
  ZodDateNullable,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type UserZodType = z.infer<typeof UserZodSchema>;

export const UserZodSchema = BaseZodSchema.extend({
  url: ZodStringNullable,
  name: ZodString,
  passwordHash: ZodString,
  email: z.string().email(),
  role: z.nativeEnum(Role),
  lastLoginAt: ZodDateNullable,
});
