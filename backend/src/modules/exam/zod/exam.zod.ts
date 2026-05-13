import { z } from 'zod';

import {
  BaseZodSchema,
  ZodBooleanNullable,
  ZodNumberNullable,
  ZodStringNullable,
} from '@/common/base/base.zod';

export type ExamZodType = z.infer<typeof ExamZodSchema>;

export const ExamZodSchema = BaseZodSchema.extend({
  code: ZodStringNullable,
  ownerId: ZodNumberNullable,
  title: ZodStringNullable,
  subTitle: ZodStringNullable,
  image: ZodStringNullable,
  gradePercentage: ZodNumberNullable,
  languageId: ZodNumberNullable,
  status: ZodStringNullable,
  numberOfQuestions: ZodNumberNullable,
  categoryId: ZodNumberNullable,
  examTypeId: ZodNumberNullable,
  examTime: ZodNumberNullable,
  showCorrection: ZodBooleanNullable,
});
