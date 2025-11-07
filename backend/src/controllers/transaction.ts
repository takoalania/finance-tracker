import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { TransactionSchema } from '../validation/transaction';

export const getTransactions = async (req: Request, res: Response) => {
    const userId = req.userId!;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;

    const filters: any = { userId };

    if (startDate && endDate) {
        const start = new Date(startDate as string);
        const end = new Date(endDate as string);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({ message: 'Invalid date range' });
        }

        filters.date = { gte: start, lte: end };
    }

    try {
        const [transactions, total] = await Promise.all([
            prisma.transaction.findMany({
                where: filters,
                skip,
                take: limit,
                orderBy: { date: 'desc' }
            }),
            prisma.transaction.count({
                where: filters,
            })
        ]);

        res.status(200).json({
            data: transactions,
            total,
            page,
            limit
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching transactions' });
    }
};

export const getTransactionById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    try {
        const transaction = await prisma.transaction.findFirst({
            where: { id, userId },
        });

        if (!transaction) {
            return res.status(404).json({ message: `Transaction with id - ${id} not found` });
        }

        res.status(200).json(transaction);
    } catch (error) {
        res.status(500).json({ message: `Error fetching transaction with id - ${id}` });
    }
};

export const createTransaction = async (req: Request, res: Response) => {
    const parseResult = TransactionSchema.safeParse(req.body);

    if (!parseResult.success) {
        return res.status(400).json({ message: 'Invalid input', errors: parseResult.error.flatten() });
    }

    const { amount, type, categoryId, date, note } = parseResult.data;
    const userId = req.userId!;

    const category = await prisma.category.findFirst({
        where: { id: categoryId, userId },
    });

    if (!category) {
        return res
        .status(403)
        .json({ message: 'Category not found or access denied' });
    }

    const newTransaction = await prisma.transaction.create({
        data: { amount, type, categoryId, date, note, userId },
    });

    res.status(201).json(newTransaction);
};

export const updateTransaction = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    const transaction = await prisma.transaction.findFirst({
        where: { id, userId},
    });

    if (!transaction) {
        return res.status(404).json({ message: `transaction with id - ${id} not found` });
    }

    const parseResult = TransactionSchema.partial().safeParse(req.body);

    if (!parseResult.success) {
        return res.status(400).json({ 
            message: 'Invalid input', 
            errors: parseResult.error.flatten() 
        });
    }

    const { categoryId } = parseResult.data;

    if (categoryId) {
        const category = await prisma.category.findFirst({
        where: { id: categoryId, userId },
        });

        if (!category) {
        return res.status(403).json({ message: 'Category not found or access denied' });
        }
    }

    const updatedTransaction = await prisma.transaction.update({
        where: { id },
        data: req.body,
    });

    res.json({
        message: `Transaction with id - ${id} updated successfully`,
        transaction: updatedTransaction,
    });
};

export const deleteTransaction = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    try {
        const transaction = await prisma.transaction.findFirst({
            where: { id, userId },
        });

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        await prisma.transaction.delete({ where: { id }});
        res.json({ message: 'Transaction deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting transaction' });
    }
};