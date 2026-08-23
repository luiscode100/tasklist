import { Router } from 'express';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { 
  validateTaskId, 
  validateCreateTask, 
  validateUpdateTask 
} from '../middlewares/taskValidator.js';

import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = Router();

//1. Proteger todas las rutas de tareas con JWT
router.use(authenticateToken);

// 3. Endpoints
router.get('/', getTasks);
router.post('/', validateCreateTask, createTask);
router.put('/:id', validateUpdateTask, updateTask);
router.delete('/:id', validateTaskId, deleteTask);

export default router;