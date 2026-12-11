import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { conectarDB } from '../config/db';
import { Usuario } from '../models/Usuario';

async function crearAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('Faltan ADMIN_EMAIL o ADMIN_PASSWORD en el .env');
  }
  if (password.length < 8) {
    throw new Error('La contraseña debe tener al menos 8 caracteres');
  }

  await conectarDB();

  const passwordHash = await bcrypt.hash(password, 10);
  await Usuario.findOneAndUpdate(
    { email: email.toLowerCase() },
    { email, passwordHash, nombre: 'Administrador' },
    { upsert: true, runValidators: true },
  );

  console.log(`Usuario administrador listo: ${email}`);
}

crearAdmin()
  .catch((error) => {
    console.error('Error al crear el administrador:', error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());