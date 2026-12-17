import { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { taskService } from '../services/taskService';
import { getErrorMessage } from '../../../services/apiError';

export function useTaskManager() {
  const { token, user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingTaskId, setPendingTaskId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    taskService
      .getTasks(token)
      .then((data) => setTasks(data))
      .catch((err) => setError(getErrorMessage(err, 'Error al obtener las tareas.')))
      .finally(() => setLoading(false));
  }, [token]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsCreating(true);

    try {
      const newTask = await taskService.createTask({ title, description }, token);
      setTasks((prev) => [newTask, ...prev]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(getErrorMessage(err, 'Error al crear la tarea.'));
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateTask = async (taskId, updatedData) => {
    setPendingTaskId(taskId);

    try {
      const updatedTask = await taskService.updateTask(taskId, updatedData, token);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch (err) {
      setError(getErrorMessage(err, 'Error al actualizar la tarea.'));
    } finally {
      setPendingTaskId(null);
    }
  };

  const handleToggleTask = (task) =>
    handleUpdateTask(task.id, {
      title: task.title,
      description: task.description || '',
      status: task.status === 'completada' ? 'pendiente' : 'completada',
    });

  const handleDeleteTask = async (id) => {
    setPendingTaskId(id);

    try {
      await taskService.deleteTask(id, token);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(getErrorMessage(err, 'Error al borrar la tarea.'));
    } finally {
      setPendingTaskId(null);
    }
  };

  return {
    user,
    tasks,
    title,
    setTitle,
    description,
    setDescription,
    loading,
    error,
    handleCreateTask,
    handleDeleteTask,
    handleUpdateTask,
    handleToggleTask,
    pendingTaskId,
    isCreating,
    clearError: () => setError(''),
    logout,
  };
}
