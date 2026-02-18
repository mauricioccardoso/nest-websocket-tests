import { z } from 'zod';
import { ZodValidationPipe } from '../../pipes/zod-validation.pipe';

const payInvoiceBodySchema = z.object({
  id: z.uuid(),
  amount: z.number().positive(),
});

export type PayInvoiceBody = z.infer<typeof payInvoiceBodySchema>;

export const bodyValidationPipe = new ZodValidationPipe(payInvoiceBodySchema);
