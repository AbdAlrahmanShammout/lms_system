import { z } from 'zod';
import { ExamStatus } from '@prisma/client';

import {
  BaseZodSchema,
  ZodBoolean,
  ZodBooleanNullable,
  ZodNumber,
  ZodNumberNullable,
  ZodString,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type ExamZodType = z.infer<typeof ExamZodSchema>;

export const ExamZodSchema = BaseZodSchema.extend({
  code: ZodString,
  ownerId: ZodNumber,
  title: ZodString,
  subTitle: ZodStringNullable,
  image: ZodStringNullable,
  gradePercentage: ZodNumber,
  languageId: ZodNumber,
  status: z.enum(ExamStatus),
  numberOfQuestions: ZodNumber,
  categoryId: ZodNumber,
  examTypeId: ZodNumber,
  examTime: ZodNumber,
  showCorrection: ZodBoolean,
});
