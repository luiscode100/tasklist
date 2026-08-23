import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/taskRoutes.js';
import { setupSwagger } from './docs/swagger.js';
import { corsOptions } from './config/cors.js';
import { authLimiter } from './middlewares/rateLimiter.js';
import helmet from 'helmet';

const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());

//Documentación de Swagger UI
if (process.env.NODE_ENV !== 'production') {
  setupSwagger(app);
}

// Endpoints de la API
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});
app.use('/api/auth', authLimiter,authRoutes);
app.use('/api/tasks', taskRoutes);

// Middleware de manejo centralizado de errores,el error detallado no se envía al cliente en producción.
app.use((err, req, res, next) => {
  console.error(err.stack); 
  const isProduction = process.env.NODE_ENV === 'production';
  res.status(err.status || 500).json({
    message: isProduction
      ? 'Error interno del servidor.'
      : err.message
  });
});

export default app;