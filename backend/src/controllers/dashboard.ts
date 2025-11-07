import { Request, Response } from 'express';
import { TopCategoriesSchema } from '../validation';
import { prisma } from '../prisma';

export const getTopCategories = async (req: Request, res: Response) => {
    const userId = req.userId!;
    const parseResult = TopCategoriesSchema.parse(req.query);
    const { startDate, endDate, page, limit } = parseResult;

    const where = {
        userId,
        ...(startDate && endDate
            ? {
                date: {
                    gte: new Date(startDate as string),
                    lte: new Date(endDate as string),
                }
            }
            : {})
    };

    try {
        const grouped = await prisma.transaction.groupBy({
            by: ['categoryId'],
            where,
            _sum: {
                amount: true,
            },
            orderBy: {
                _sum: {
                    amount: 'desc',
                },
            },
            skip: (page - 1) * limit,
            take: limit,
        });

        const result = await Promise.all(
            grouped.map(async (g) => {
                const category = await prisma.category.findUnique({
                where: { id: g.categoryId },
                });

                return {
                categoryId: g.categoryId,
                categoryName: category?.name || 'Unknown',
                totalAmount: g._sum.amount || 0,
                };
            })
        );

        res.json({ data: result });
    } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Invalid query or internal error' });
    }
};

export const getWeeklySummary = async (req: Request, res: Response) => {
  const userId = req.userId!;
  const { startDate, endDate } = req.query as { startDate?: string; endDate?: string };

  const where = {
    userId,
    ...(startDate && endDate
      ? {
          date: {
            gte: new Date(startDate),
            lte: new Date(endDate),
          },
        }
      : {}),
  };

  try {
    const transactions = await prisma.transaction.findMany({
      where,
      select: {
        date: true,
        amount: true,
        type: true,
      },
    });

    const result: Record<string, { income: number; expense: number }> = {
      Monday: { income: 0, expense: 0 },
      Tuesday: { income: 0, expense: 0 },
      Wednesday: { income: 0, expense: 0 },
      Thursday: { income: 0, expense: 0 },
      Friday: { income: 0, expense: 0 },
      Saturday: { income: 0, expense: 0 },
      Sunday: { income: 0, expense: 0 },
    };

    for (const tx of transactions) {
      const dayName = new Date(tx.date).toLocaleDateString('en-US', { weekday: 'long' });
      if (tx.type === 'INCOME') {
        result[dayName].income += tx.amount;
      } else if (tx.type === 'EXPENSE') {
        result[dayName].expense += tx.amount;
      }
    }

    res.status(200).json({ data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to calculate weekly summary' });
  }
};

export const getMonthlySummary = async (req: Request, res: Response) => {
  const userId = req.userId!;
  const { startDate, endDate } = req.query as { startDate?: string; endDate?: string };

  const where = {
    userId,
    ...(startDate && endDate
      ? {
          date: {
            gte: new Date(startDate),
            lte: new Date(endDate),
          },
        }
      : {}),
  };

  try {
    const transactions = await prisma.transaction.findMany({
      where,
      select: {
        date: true,
        amount: true,
        type: true,
      },
    });

    const summaryMap: Record<
      string,
      { income: number; expense: number }
    > = {};

    for (const tx of transactions) {
      const monthKey = new Date(tx.date).toISOString().slice(0, 7);
      if (!summaryMap[monthKey]) {
        summaryMap[monthKey] = { income: 0, expense: 0 };
      }

      if (tx.type === 'INCOME') {
        summaryMap[monthKey].income += tx.amount;
      } else if (tx.type === 'EXPENSE') {
        summaryMap[monthKey].expense += tx.amount;
      }
    }

    const sorted = Object.entries(summaryMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, totals]) => ({
        month,
        ...totals,
      }));

    res.status(200).json({ data: sorted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to calculate monthly summary' });
  }
};
