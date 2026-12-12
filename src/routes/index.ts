import { Router } from 'express';
import categoriaRoutes from './categoria.routes';
import platoRoutes from './plato.routes';
import authRoutes from './auth.routes';

const router = Router();

router.use('/categorias', categoriaRoutes);
router.use('/platos', platoRoutes);
router.use('/auth', authRoutes);

export default router;