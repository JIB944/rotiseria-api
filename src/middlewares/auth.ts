import type { RequestHandler } from 'express';
import { HttpError } from './errorHandler';
import { verificarToken } from '../utils/jwt';

export const auth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    throw new HttpError(401, 'Falta el token de autenticación');
  }

  try {
    res.locals.usuario = verificarToken(header.slice(7));
  } catch {
    throw new HttpError(401, 'Token inválido o vencido');
  }

  next();
};