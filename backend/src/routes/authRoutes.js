import { Router } from 'express';
import { login, me, register } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { loginValidator, registerValidator } from '../validations/authValidation.js';

const router = Router();

router.post('/register', validate(registerValidator, 'body'), register);
router.post('/login', validate(loginValidator, 'body'), login);
router.get('/me', protect, me);

export default router;
