import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import authRoutes from './routes/auth';
import categoryRoutes from './routes/category';
import transactionRouter from './routes/transaction';
import balanceRouter from './routes/balance';
import dashboardRouter from './routes/dashboard';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({
    message: 'Finance Tracker API is up and running!',
    version: '1.0.0',
  })
})
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/transactions', transactionRouter);
app.use('/api/balances', balanceRouter);
app.use('/api/dashboard', dashboardRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));