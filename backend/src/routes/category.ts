import express from 'express';
import { authenticateToken } from '../middlewares/authMiddleware';
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from '../controllers/category';
import { CategorySchema, validateBody } from '../validation';

const categoryRouter = express.Router();

categoryRouter.use(authenticateToken);

categoryRouter.get('/', getCategories);
categoryRouter.get('/:id', getCategoryById);
categoryRouter.post('/', validateBody(CategorySchema), createCategory);
categoryRouter.patch('/:id', validateBody(CategorySchema.partial()), updateCategory);
categoryRouter.delete('/:id', deleteCategory);

export default categoryRouter;