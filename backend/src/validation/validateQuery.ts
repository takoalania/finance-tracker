import { ZodSchema } from 'zod';
import { Request, Response, NextFunction } from 'express';

export function validateQuery<T>(schema: ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues });
    }

    req.query = result.data as any;
    next();
  };
}
