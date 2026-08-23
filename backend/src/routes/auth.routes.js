import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { 
  registerValidationRules, 
  loginValidationRules, 
  validateAuth 
} from '../middlewares/authValidator.js';

const router = Router();

// Ruta de registro con validación de contraseña robusta
router.post('/register', registerValidationRules, validateAuth, register);

// Ruta de login con validación de campos obligatorios
router.post('/login', loginValidationRules, validateAuth, login);

export default router;