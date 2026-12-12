import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { Usuario } from '../models/Usuario';
import { HttpError } from '../middlewares/errorHandler';
import { firmarToken, type TokenPayload } from '../utils/jwt';

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };

  const usuario = await Usuario.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  const coincide = usuario ? await bcrypt.compare(password, usuario.passwordHash) : false;

  if (!usuario || !coincide) {
    throw new HttpError(401, 'Email o contraseña incorrectos');
  }

  const token = firmarToken({ id: usuario.id, email: usuario.email });
  res.json({
    token,
    usuario: { id: usuario.id, email: usuario.email, nombre: usuario.nombre },
  });
}

export async function perfil(_req: Request, res: Response) {
  const { id } = res.locals.usuario as TokenPayload;

  const usuario = await Usuario.findById(id);
  if (!usuario) {
    throw new HttpError(401, 'El usuario ya no existe');
  }

  res.json({ id: usuario.id, email: usuario.email, nombre: usuario.nombre });
}