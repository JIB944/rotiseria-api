import { Schema, model, Types } from 'mongoose';

export const DIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'] as const;
export type Dia = (typeof DIAS)[number];

export interface IPlato {
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: Types.ObjectId;
  imagenUrl: string;
  disponible: boolean;
  destacado: boolean;
  dias: Dia[];
  activo: boolean;
}

const platoSchema = new Schema<IPlato>(
  {
    nombre: { type: String, required: true, trim: true, maxlength: 60 },
    descripcion: { type: String, default: '', trim: true, maxlength: 200 },
    precio: { type: Number, required: true, min: 1 },
    categoria: { type: Schema.Types.ObjectId, ref: 'Categoria', required: true },
    imagenUrl: { type: String, default: '', trim: true },
    disponible: { type: Boolean, default: true },
    destacado: { type: Boolean, default: false },
    dias: { type: [String], enum: DIAS, default: [...DIAS] },
    activo: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

export const Plato = model<IPlato>('Plato', platoSchema, 'platos');