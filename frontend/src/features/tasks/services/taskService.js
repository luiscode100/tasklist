import { apiFetch } from '../../../services/httpClient';

export const taskService = {
  getTasks: (token) => apiFetch('/tasks', { token }),
  createTask: (taskData, token) => apiFetch('/tasks', { method: 'POST', body: taskData, token }),
  updateTask: (id, taskData, token) => apiFetch(`/tasks/${id}`, { method: 'PUT', body: taskData, token }),
  deleteTask: (id, token) => apiFetch(`/tasks/${id}`, { method: 'DELETE', token }),
};
