import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import wellnessRoutes from './routes/wellnessRoutes';
import journalRoutes from './routes/journalRoutes';
import chatRoutes from './routes/chatRoutes';
import { connectMongo } from './mongoClient';

dotenv.config();

// Connect to MongoDB
connectMongo();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/wellness', wellnessRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/chat', chatRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'mindcare-core-api' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
