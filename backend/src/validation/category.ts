import { z } from 'zod';
import { CATEGORY_TYPES } from '../constants/categoryTypes';

export const CategorySchema = z.object({
    name: z.string().min(1),
    type: z.enum(CATEGORY_TYPES),
});

export type CategoryCreateInput = z.infer<typeof CategorySchema>;