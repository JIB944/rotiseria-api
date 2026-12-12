import type { Request, Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { Plato, DIAS, type Dia } from '../models/Plato';
import { Categoria } from '../models/Categoria';
import { HttpError } from '../middlewares/errorHandler';

function validarId(id: string) {
  if (!isValidObjectId(id)) {
    throw new HttpError(400, 'El id no es válido');
  }
}

async function validarCategoria(id: string) {
  const existe = await Categoria.exists({ _id: id });
  if (!existe) {
    throw new HttpError(400, 'La categoría no existe');
  }
}

// ---------- Públicos ----------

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
  validarId(req.params.id);

  const plato = await Plato.findOne({ _id: req.params.id, activo: true }).populate(
    'categoria',
    'nombre',
  );
  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.json(plato);
}

// ---------- Privados (requieren token) ----------

export async function listarPlatosAdmin(req: Request, res: Response) {
  const { estado = 'todos' } = req.query;
  const filtro: Record<string, unknown> = {};

  if (estado === 'activos') {
    filtro.activo = true;
  } else if (estado === 'inactivos') {
    filtro.activo = false;
  } else if (estado !== 'todos') {
    throw new HttpError(400, 'El estado debe ser activos, inactivos o todos');
  }

  const platos = await Plato.find(filtro).populate('categoria', 'nombre').sort({ nombre: 1 });
  res.json(platos);
}

export async function crearPlato(req: Request, res: Response) {
  await validarCategoria(req.body.categoria);

  const plato = await Plato.create(req.body);
  await plato.populate('categoria', 'nombre');

  res.status(201).json(plato);
}

export async function actualizarPlato(req: Request<{ id: string }>, res: Response) {
  validarId(req.params.id);
  await validarCategoria(req.body.categoria);

  const plato = await Plato.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  }).populate('categoria', 'nombre');

  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.json(plato);
}

export async function cambiarDisponible(req: Request<{ id: string }>, res: Response) {
  validarId(req.params.id);

  const plato = await Plato.findByIdAndUpdate(
    req.params.id,
    { disponible: req.body.disponible },
    { returnDocument: 'after' },
  ).populate('categoria', 'nombre');

  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.json(plato);
}

export async function cambiarActivo(req: Request<{ id: string }>, res: Response) {
  validarId(req.params.id);

  const plato = await Plato.findByIdAndUpdate(
    req.params.id,
    { activo: req.body.activo },
    { returnDocument: 'after' },
  ).populate('categoria', 'nombre');

  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.json(plato);
}

export async function eliminarPlato(req: Request<{ id: string }>, res: Response) {
  validarId(req.params.id);

  const plato = await Plato.findByIdAndDelete(req.params.id);
  if (!plato) {
    throw new HttpError(404, 'Plato no encontrado');
  }

  res.status(204).send();
}