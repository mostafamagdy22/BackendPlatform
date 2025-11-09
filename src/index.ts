import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import userRoutes from './userRoutes'; // Temporarily placed in src

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
