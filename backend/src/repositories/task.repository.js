// src/repositories/task.repository.js
import { query } from '../config/db.js';

export const TaskRepository = {
  // Obtener todas las tareas de un usuario
  findByUserId: async (userId) => {
    const result = await query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC;',
      [userId]
    );
    return result.rows;
  },

  // Crear una nueva tarea
  create: async ({ userId, title, description }) => {
    const result = await query(
      'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *;',
      [userId, title, description]
    );
    return result.rows[0];
  },

update: async (id, userId, { title, description, status }) => {
  const result = await query(
    `UPDATE tasks 
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         status = COALESCE($3, status),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $4 AND user_id = $5 
     RETURNING *;`,
    [title, description, status, id, userId]
  );
  return result.rows[0];
},

  // Borrar una tarea
  delete: async (id, userId) => {
    const result = await query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *;',
      [id, userId]
    );
    return result.rows[0];
  }
};