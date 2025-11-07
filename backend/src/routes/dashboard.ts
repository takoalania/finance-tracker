import express from 'express';
import { authenticateToken } from '../middlewares/authMiddleware';
import { MonthlySummarySchema, TopCategoriesSchema, WeeklySummarySchema } from '../validation';
import { getMonthlySummary, getTopCategories, getWeeklySummary } from '../controllers/dashboard';
import { validateQuery } from '../validation/validateQuery';

const dashboardRouter = express.Router();

dashboardRouter.use(authenticateToken);

dashboardRouter.get('/', validateQuery(TopCategoriesSchema), getTopCategories);
dashboardRouter.get('/weekly-summary', validateQuery(WeeklySummarySchema), getWeeklySummary);
dashboardRouter.get('/monthly-summary', validateQuery(MonthlySummarySchema), getMonthlySummary);

export default dashboardRouter;