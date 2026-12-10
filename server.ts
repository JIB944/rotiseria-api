import 'dotenv/config';
import app from './src/app';
import { conectarDB } from './src/config/db';

const PORT = Number(process.env.PORT) || 3000;

async function iniciar() {
  try {
    await conectarDB();
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(`API escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a MongoDB:', error);
    process.exit(1);
  }
}

iniciar();