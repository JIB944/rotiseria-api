import { Router } from 'express';
import { listarPlatos, obtenerPlato } from '../controllers/plato.controller';

const router = Router();

router.get('/', listarPlatos);
router.get('/:id', obtenerPlato);

export default router;