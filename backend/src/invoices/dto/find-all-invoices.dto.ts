import { z } from 'zod';
import { ZodValidationPipe } from '../../pipes/zod-validation.pipe';

const pageQueryParamSchema = z
  .string()
  .optional()
  .default('1')
  .transform(Number)
  .pipe(z.number().min(1));

export const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema);

export type PageQueryParam = z.infer<typeof pageQueryParamSchema>;
