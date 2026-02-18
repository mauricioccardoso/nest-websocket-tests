import { z } from 'zod';
import { ZodValidationPipe } from '../../pipes/zod-validation.pipe';

const createInvoiceBodySchema = z.object({
  amount: z.number().positive(),
  dueDate: z.iso.date(),
});

export type CreateInvoiceBody = z.infer<typeof createInvoiceBodySchema>;

export const bodyValidationPipe = new ZodValidationPipe(
  createInvoiceBodySchema,
);
