import type { ErrorRequestHandler, RequestHandler } from 'express';

export class HttpError extends Error {
  status: number;
  detalles?: string[];

  constructor(status: number, message: string, detalles?: string[]) {
    super(message);
    this.status = status;
    this.detalles = detalles;
  }
}

export const rutaNoEncontrada: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, `No existe la ruta ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message, detalles: err.detalles });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
};