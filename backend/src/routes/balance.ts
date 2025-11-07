import express from 'express';
import { getBalance } from '../controllers/balance';
import { authenticateToken } from '../middlewares/authMiddleware';
import { validateQuery } from '../validation/validateQuery';
import { BalanceSchema } from '../validation';

const balanceRouter = express.Router();

balanceRouter.use(authenticateToken);

balanceRouter.get('/', validateQuery(BalanceSchema), getBalance);

export default balanceRouter;
