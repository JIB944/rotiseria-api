import mongoose from 'mongoose';

let conexion: Promise<typeof mongoose> | null = null;

export async function conectarDB(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!conexion) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('Falta la variable de entorno MONGODB_URI');
    }
    conexion = mongoose.connect(uri);
  }

  try {
    return await conexion;
  } catch (error) {
    conexion = null;
    throw error;
  }
}