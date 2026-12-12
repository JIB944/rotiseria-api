import { Router } from 'express';
import {
  listarPlatos,
  obtenerPlato,
  listarPlatosAdmin,
  crearPlato,
  actualizarPlato,
  cambiarDisponible,
  cambiarActivo,
  eliminarPlato,
} from '../controllers/plato.controller';
import { auth } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { platoSchema, disponibleSchema, activoSchema } from '../validations/plato.validation';

const router = Router();

// Públicas
router.get('/', listarPlatos);

// Privadas: /admin va antes de /:id para que "admin" no se interprete como un id
router.get('/admin', auth, listarPlatosAdmin);

router.get('/:id', obtenerPlato);

router.post('/', auth, validate(platoSchema), crearPlato);
router.put('/:id', auth, validate(platoSchema), actualizarPlato);
router.patch('/:id/disponible', auth, validate(disponibleSchema), cambiarDisponible);
router.patch('/:id/activo', auth, validate(activoSchema), cambiarActivo);
router.delete('/:id', auth, eliminarPlato);

export default router;