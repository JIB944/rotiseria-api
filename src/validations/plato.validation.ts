import Joi from 'joi';
import { DIAS } from '../models/Plato';

export const platoSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(60).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'string.max': 'El nombre no puede superar los 60 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  descripcion: Joi.string().trim().max(200).allow('').default('').messages({
    'string.max': 'La descripción no puede superar los 200 caracteres',
  }),
  precio: Joi.number().positive().max(10000000).required().messages({
    'number.base': 'El precio debe ser un número',
    'number.positive': 'El precio debe ser mayor a 0',
    'number.max': 'El precio es demasiado alto',
    'any.required': 'El precio es obligatorio',
  }),
  categoria: Joi.string().hex().length(24).required().messages({
    'string.empty': 'La categoría es obligatoria',
    'string.hex': 'La categoría no es válida',
    'string.length': 'La categoría no es válida',
    'any.required': 'La categoría es obligatoria',
  }),
  imagenUrl: Joi.string()
    .trim()
    .uri({ scheme: ['http', 'https'] })
    .allow('')
    .default('')
    .messages({ 'string.uri': 'La URL de la imagen no es válida' }),
  disponible: Joi.boolean().default(true),
  destacado: Joi.boolean().default(false),
  dias: Joi.array()
    .items(Joi.string().valid(...DIAS))
    .min(1)
    .unique()
    .default([...DIAS])
    .messages({
      'array.min': 'Elegí al menos un día',
      'any.only': 'Hay un día no válido',
      'array.unique': 'Hay días repetidos',
    }),
});

export const disponibleSchema = Joi.object({
  disponible: Joi.boolean().required().messages({
    'any.required': 'Falta indicar si está disponible',
    'boolean.base': 'disponible debe ser true o false',
  }),
});

export const activoSchema = Joi.object({
  activo: Joi.boolean().required().messages({
    'any.required': 'Falta indicar si está activo',
    'boolean.base': 'activo debe ser true o false',
  }),
});