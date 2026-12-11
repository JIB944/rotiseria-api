import { Router } from 'express';
import categoriaRoutes from './categoria.routes';
import platoRoutes from './plato.routes';

const router = Router();

router.use('/categorias', categoriaRoutes);
router.use('/platos', platoRoutes);

export default router;