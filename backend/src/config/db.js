import pg from 'pg';
import dotenv from 'dotenv';

// Cargar variables de entorno desde el archivo .env
dotenv.config();

const { Pool } = pg;

// Configuración del pool de conexiones
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Método helper para ejecutar consultas SQL en cualquier parte del código
export const query = (text, params) => pool.query(text, params);

export default pool;