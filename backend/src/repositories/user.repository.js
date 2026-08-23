import { query } from '../config/db.js';

export const UserRepository = {
  findByEmail: async (email) => {
    const sql = 'SELECT * FROM users WHERE email = $1;';
    const { rows } = await query(sql, [email]);
    return rows[0];
  },

  createUser: async (email, hashedPassword) => {
    const sql = `
      INSERT INTO users (email, password) 
      VALUES ($1, $2) 
      RETURNING id, email, role, status, created_at;
    `;
    const { rows } = await query(sql, [email, hashedPassword]);
    return rows[0];
  },

  findById: async (id) => {
    const sql = 'SELECT id, email, role, status, created_at FROM users WHERE id = $1;';
    const { rows } = await query(sql, [id]);
    return rows[0];
  }
};