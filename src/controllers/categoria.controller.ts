import type { Request, Response } from 'express';
import { Categoria } from '../models/Categoria';

export async function listarCategorias(_req: Request, res: Response) {
  const categorias = await Categoria.find({ activa: true }).sort({ orden: 1 });
  res.json(categorias);
}