import { z } from 'zod';
import { CATEGORY_TYPES } from '../constants/categoryTypes';

export const TransactionSchema = z.object({
    amount: z.number().positive('Amount must be greater than 0'),
    type: z.enum(CATEGORY_TYPES),
    categoryId: z.string().uuid('Category ID must be a valid UUID'),
    date: z.string().optional(),
    note: z.string().optional(),
});

export type TransactionCreateInput = z.infer<typeof TransactionSchema>;