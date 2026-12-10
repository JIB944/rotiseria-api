import { conectarDB } from './config/db';
import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());
app.use(async (_req, _res, next) => {
  try {
    await conectarDB();
    next();
  } catch (error) {
    next(error);
  }
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? 'conectada' : 'desconectada',
  });
});

export default app;