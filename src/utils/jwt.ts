import jwt, { type SignOptions } from 'jsonwebtoken';

export interface TokenPayload {
  id: string;
  email: string;
}

function obtenerSecreto(): string {
  const secreto = process.env.JWT_SECRET;
  if (!secreto) {
    throw new Error('Falta la variable de entorno JWT_SECRET');
  }
  return secreto;
}

export function firmarToken(payload: TokenPayload): string {
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? '8h') as SignOptions['expiresIn'];
  return jwt.sign(payload, obtenerSecreto(), { expiresIn });
}

export function verificarToken(token: string): TokenPayload {
  return jwt.verify(token, obtenerSecreto()) as TokenPayload;
}