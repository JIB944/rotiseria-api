import 'dotenv/config';
import mongoose from 'mongoose';
import { conectarDB } from '../config/db';
import { Categoria } from '../models/Categoria';
import { Plato, type Dia } from '../models/Plato';

const categorias = [
  { nombre: 'Minutas', orden: 1 },
  { nombre: 'Pastas', orden: 2 },
  { nombre: 'Empanadas y tartas', orden: 3 },
  { nombre: 'Guarniciones', orden: 4 },
  { nombre: 'Postres', orden: 5 },
];

type PlatoSeed = {
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  dias?: Dia[];
  destacado?: boolean;
};

const platos: PlatoSeed[] = [
  { nombre: 'Milanesa de carne con papas fritas', descripcion: 'Milanesa de nalga con papas fritas caseras', precio: 11000, categoria: 'Minutas', destacado: true },
  { nombre: 'Milanesa napolitana con puré', descripcion: 'Con salsa, jamón y muzzarella gratinada', precio: 12500, categoria: 'Minutas', destacado: true },
  { nombre: 'Suprema de pollo con ensalada', descripcion: 'Suprema rebozada con ensalada mixta', precio: 10500, categoria: 'Minutas' },
  { nombre: 'Hamburguesa completa con papas', descripcion: 'Carne, lechuga, tomate, jamón, queso y huevo', precio: 9800, categoria: 'Minutas' },
  { nombre: 'Ñoquis con salsa bolognesa', descripcion: 'Ñoquis de papa caseros', precio: 9500, categoria: 'Pastas', dias: ['jue', 'dom'] },
  { nombre: 'Ravioles de verdura con fileto', descripcion: 'Rellenos de acelga y ricota', precio: 9800, categoria: 'Pastas' },
  { nombre: 'Lasaña de carne', descripcion: 'Capas de pasta, carne, salsa y bechamel', precio: 11500, categoria: 'Pastas', dias: ['jue', 'vie', 'sab', 'dom'], destacado: true },
  { nombre: 'Sorrentinos de jamón y queso', descripcion: 'Con salsa rosa', precio: 10200, categoria: 'Pastas' },
  { nombre: 'Empanadas de carne x 6', descripcion: 'Carne cortada a cuchillo, al horno', precio: 7800, categoria: 'Empanadas y tartas' },
  { nombre: 'Empanadas de jamón y queso x 6', descripcion: 'Al horno', precio: 7500, categoria: 'Empanadas y tartas' },
  { nombre: 'Tarta de jamón y queso', descripcion: 'Porción grande', precio: 8500, categoria: 'Empanadas y tartas' },
  { nombre: 'Tarta de verdura', descripcion: 'Acelga, cebolla y huevo', precio: 8200, categoria: 'Empanadas y tartas' },
  { nombre: 'Papas fritas', descripcion: 'Porción para dos', precio: 4500, categoria: 'Guarniciones' },
  { nombre: 'Puré de papas', descripcion: 'Con manteca y nuez moscada', precio: 3800, categoria: 'Guarniciones' },
  { nombre: 'Ensalada mixta', descripcion: 'Lechuga, tomate y cebolla', precio: 3500, categoria: 'Guarniciones' },
  { nombre: 'Flan casero con dulce de leche', descripcion: 'Porción individual', precio: 3800, categoria: 'Postres' },
  { nombre: 'Budín de pan', descripcion: 'Con caramelo', precio: 3500, categoria: 'Postres' },
];

async function seed() {
  await conectarDB();

  await Plato.deleteMany({});
  await Categoria.deleteMany({});

  const creadas = await Categoria.insertMany(categorias);
  const idPorNombre = new Map(creadas.map((c) => [c.nombre, c._id]));

  const documentos = platos.map(({ categoria, ...resto }) => {
    const id = idPorNombre.get(categoria);
    if (!id) {
      throw new Error(`Categoría inexistente: ${categoria}`);
    }
    return { ...resto, categoria: id };
  });

  await Plato.insertMany(documentos);
  console.log(`Cargadas ${creadas.length} categorías y ${documentos.length} platos`);
}

seed()
  .catch((error) => {
    console.error('Error en el seed:', error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());