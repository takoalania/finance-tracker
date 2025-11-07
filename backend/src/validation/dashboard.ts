import { z } from 'zod';

export const TopCategoriesSchema = z.object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    page: z.preprocess((val) => Number(val), z.number().int().positive()).default(1),
    limit: z.preprocess((val) => Number(val), z.number().int().positive()).default(10),
});

export const WeeklySummarySchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const MonthlySummarySchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});