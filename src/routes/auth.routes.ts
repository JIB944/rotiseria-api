import { Router } from 'express';
import { login, perfil } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate';
import { auth } from '../middlewares/auth';
import { loginSchema } from '../validations/auth.validation';

const router = Router();

router.post('/login', validate(loginSchema), login);
router.get('/me', auth, perfil);

export default router;