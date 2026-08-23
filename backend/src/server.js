import app from './app.js';
import pool from './config/db.js';
import dotenv from 'dotenv';

//lee .env
dotenv.config();

const PORT = process.env.PORT || 3000;

// Probar conexión a la base de datos
pool.connect()
  .then(() => {
    console.log('Conexión exitosa a PostgreSQL');
    
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
      console.log(`Documentación Swagger en http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('Error al conectar a PostgreSQL:', err.message);
  });