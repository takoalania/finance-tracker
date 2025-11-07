import express from 'express';
import { authenticateToken } from '../middlewares/authMiddleware';
import { createTransaction, deleteTransaction, getTransactionById, getTransactions, updateTransaction } from '../controllers/transaction';
import { TransactionSchema, validateBody } from '../validation';

const transactionRouter = express.Router();

transactionRouter.use(authenticateToken);

transactionRouter.get('/', getTransactions);
transactionRouter.get('/:id', getTransactionById);
transactionRouter.post('/', validateBody(TransactionSchema), createTransaction);
transactionRouter.patch('/:id', validateBody(TransactionSchema.partial()), updateTransaction);
transactionRouter.delete('/:id', deleteTransaction);

export default transactionRouter;