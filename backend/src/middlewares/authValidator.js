import { body, validationResult } from 'express-validator';


// 1. Reglas de validación para el registro
export const registerValidationRules = [
  body('email')
    .trim()
    .isEmail().withMessage('Debes proporcionar un email válido.')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres.')
    .matches(/[A-Z]/).withMessage('La contraseña debe contener al menos una letra mayúscula.')
    .matches(/[a-z]/).withMessage('La contraseña debe contener al menos una letra minúscula.')
    .matches(/[0-9]/).withMessage('La contraseña debe contener al menos un número.')
];

// 2. Reglas de validación para el login (formato básico)
export const loginValidationRules = [
  body('email')
    .trim()
    .isEmail().withMessage('Debes proporcionar un email válido.')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('La contraseña es requerida.')
];

// 3. Middleware que frena la petición si hay errores
export const validateAuth = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};