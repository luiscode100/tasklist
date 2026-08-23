// src/services/task.service.js
import { TaskRepository } from '../repositories/task.repository.js';

export const TaskService = {
  getUserTasks: async (userId) => {
    return await TaskRepository.findByUserId(userId);
  },

  createNewTask: async ({ userId, title, description }) => {
    if (!title) {
      throw new Error('El título de la tarea es obligatorio');
    }
    return await TaskRepository.create({ userId, title, description });
  },

  updateTask: async (id, userId, { title, description, status }) => {
    const updatedTask = await TaskRepository.update(id, userId, { title, description, status });
    if (!updatedTask) {
      throw new Error('Tarea no encontrada o no autorizada');
    }
    return updatedTask;
  },

  removeTask: async (id, userId) => {
    const deletedTask = await TaskRepository.delete(id, userId);
    if (!deletedTask) {
      throw new Error('Tarea no encontrada o no autorizada');
    }
    return deletedTask;
  }
};