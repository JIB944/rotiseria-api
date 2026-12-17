import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { conectarDB } from './config/db';
import routes from './routes';
import { errorHandler, rutaNoEncontrada } from './middlewares/errorHandler';

const app = express();

const origenesPermitidos: (string | RegExp)[] = (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
  .split(',')
  .map((origen) => origen.trim());

// Deploys de Preview del frontend en Vercel
origenesPermitidos.push(/^https:\/\/rotiseria-front-[a-z0-9-]+-jib-944\.vercel\.app$/);

app.use(cors({ origin: origenesPermitidos }));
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

app.use('/api', routes);

app.use(rutaNoEncontrada);
app.use(errorHandler);

export default app;