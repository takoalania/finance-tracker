import { z } from 'zod';
import { CATEGORY_TYPES } from '../constants/categoryTypes';

export const BalanceSchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Month must be in YYYY-MM format')
    .optional(),
  type: z.enum(CATEGORY_TYPES).optional(),
});

export type BalanceQuery = z.infer<typeof BalanceSchema>;
