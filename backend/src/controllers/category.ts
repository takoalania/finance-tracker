import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { CategorySchema } from '../validation/category';

export const getCategories = async (req: Request, res: Response) => {
    const userId = req.userId!;

    try {
        const categories = await prisma.category.findMany({
            where: { userId },
        });
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching categories' });
    }
};

export const getCategoryById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    try {
        const category = await prisma.category.findFirst({
            where: { id, userId },
        });

        if (!category) {
            return res.status(404).json({ message: `category with id - ${id} not found` });
        }

        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ message: `Error fetching category with id - ${id}` });
    }
};

export const createCategory = async (req: Request, res: Response) => {
    const parseResult = CategorySchema.safeParse(req.body);

    if (!parseResult.success) {
        return res.status(400).json({ 
            message: 'Invalid input', 
            errors: parseResult.error.flatten() 
        });
    }

    const { name, type } = parseResult.data;
    const userId = req.userId!;

    const newCategory = await prisma.category.create({
    data: { name, type, userId },
  });

  res.status(201).json(newCategory);
};

export const updateCategory = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    const category = await prisma.category.findFirst({
        where: { id, userId },
    });

    if (!category) {
        return res.status(404).json({ message: `Category with id - ${id} not found` });
    }

    const parseResult = CategorySchema.partial().safeParse(req.body);

    if (!parseResult.success) {
        return res.status(400).json({ 
            message: 'Invalid input', 
            errors: parseResult.error.flatten() 
        });
    }

    const updatedCategory = await prisma.category.update({
        where: { id },
        data: parseResult.data,
    });

    res.json({
        message: `Category with id - ${id} updated successfully`,
        category: updatedCategory,
    });
};

export const deleteCategory = async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = req.userId!;

    try {
        const category = await prisma.category.findFirst({
            where: { id, userId },
        });

        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        await prisma.category.delete({ where: { id }});
        res.json({ message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting category' });
    }
};
