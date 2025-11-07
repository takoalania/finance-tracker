import { Router } from 'express';
import { login, register } from '../controllers/auth';
import { validateBody } from '../validation/validateBody';
import { authSchema } from '../validation/auth';

const router = Router();

router.post('/register', validateBody(authSchema), register);
router.post('/login', login);

export default router;