import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getBalance = async (req: Request, res: Response) => {
    const userId = req.userId!;
    const { startDate, endDate } = req.query;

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
        const [income, expense] = await Promise.all([
            prisma.transaction.aggregate({
                _sum: { amount: true },
                where: { ...where, type: 'INCOME' }
            }),
            prisma.transaction.aggregate({
                _sum: { amount: true },
                where: { ...where, type: 'EXPENSE' }
            }),
        ]);

        const incomeTotal = income._sum.amount || 0;
        const expenseTotal = expense._sum.amount || 0;

        res.status(200).json({
            income: incomeTotal,
            expense: expenseTotal,
            balance: incomeTotal - expenseTotal,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error calculating balance' });
    }
};