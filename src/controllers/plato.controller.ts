import type { Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { Plato, DIAS, type Dia } from '../models/Plato';
import { HttpError } from '../middlewares/errorHandler';

export async function listarPlatos(req: Request, res: Response) {
  const filtro: Record<string, unknown> = { activo: true };
  const { categoria, dia } = req.query;

  if (typeof categoria === 'string') {
    if (!isValidObjectId(categoria)) {
      throw new HttpError(400, 'El id de categoría no es válido');
    }
    filtro.categoria = categoria;
  }

  if (typeof dia === 'string') {
    if (!DIAS.includes(dia as Dia)) {
      throw new HttpError(400, `El día debe ser uno de: ${DIAS.join(', ')}`);
    }
    filtro.dias = dia;
  }

  const platos = await Plato.find(filtro).populate('categoria', 'nombre').sort({ nombre: 1 });
  res.json(platos);
}

export async function obtenerPlato(req: Request<{ id: string }>, res: Response) {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    throw new HttpError(400, 'El id no es válido');
  }

  const plato = await Plato.findOne({ _id: id, activo: true }).populate('categoria', 'nombre');
  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.json(plato);
}