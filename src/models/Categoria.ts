import { Schema, model } from 'mongoose';

export interface ICategoria {
  nombre: string;
  orden: number;
  activa: boolean;
}

const categoriaSchema = new Schema<ICategoria>(
  {
    nombre: { type: String, required: true, unique: true, trim: true, maxlength: 40 },
    orden: { type: Number, default: 0 },
    activa: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

export const Categoria = model<ICategoria>('Categoria', categoriaSchema, 'categorias');