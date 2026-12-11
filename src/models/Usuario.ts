import { Schema, model } from 'mongoose';

export interface IUsuario {
  email: string;
  passwordHash: string;
  nombre: string;
}

const usuarioSchema = new Schema<IUsuario>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    nombre: { type: String, required: true, trim: true },
  },
  { timestamps: true, versionKey: false },
);

export const Usuario = model<IUsuario>('Usuario', usuarioSchema, 'usuarios');