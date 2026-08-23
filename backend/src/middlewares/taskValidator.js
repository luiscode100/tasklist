import { body, param } from 'express-validator';
import { validateAuth } from '../middlewares/authValidator.js';

export const validateTaskId = [
  param('id')
    .isUUID().withMessage('El ID proporcionado no es un UUID válido.'),
  validateAuth
];

export const validateCreateTask = [
  body('title')
    .trim()
    .notEmpty().withMessage('El título de la tarea es obligatorio.')
    .isLength({ max: 255 }).withMessage('El título no puede superar los 255 caracteres.'),
  body('description')
    .optional()
    .trim(),
  validateAuth
];

export const validateUpdateTask = [
  param('id')
    .isUUID().withMessage('El ID proporcionado no es un UUID válido.'),
  body('status')
    .notEmpty().withMessage('El estado es obligatorio.')
    .isIn(['pendiente', 'en_progreso', 'completada'])
    .withMessage('El estado debe ser: pendiente, en_progreso o completada.'),
  validateAuth
];