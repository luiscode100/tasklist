import { TaskService } from '../services/task.service.js';

export const getTasks = async (req, res) => {
  try {
    const tasks = await TaskService.getUserTasks(req.user.id);
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newTask = await TaskService.createNewTask({
      userId: req.user.id,
      title,
      description
    });
    return res.status(201).json(newTask);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const updatedTask = await TaskService.updateTask(id, req.user.id, { title, description, status });
    return res.json(updatedTask);
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await TaskService.removeTask(id, req.user.id);
    return res.json({ message: 'Tarea eliminada correctamente' });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};