import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import imageRoutes from './routes/imageRoutes.js';
import { setDbReady } from './utils/store.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb+srv://Wajahat:babban_714370?@cluster0.jmdbofn.mongodb.net/portfolio';

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/images', imageRoutes);

mongoose
  .connect(mongoUri)
  .then(() => {
    setDbReady(true);
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.warn('MongoDB connection failed, continuing with fallback store:', error.message);
    setDbReady(false);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
