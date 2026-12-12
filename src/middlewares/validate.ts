import type { RequestHandler } from 'express';
import type { ObjectSchema } from 'joi';
import { HttpError } from './errorHandler';

export const validate =
  (schema: ObjectSchema): RequestHandler =>
  (req, _res, next) => {
    const { error, value } = schema.validate(req.body ?? {}, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      throw new HttpError(
        400,
        'Datos inválidos',
        error.details.map((d) => d.message),
      );
    }
    req.body = value;
    next();
  };