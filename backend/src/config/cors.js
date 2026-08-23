
const allowedOrigins = process.env.NODE_ENV === 'production'
  ? ['https://tu-saas-frontend.com']
  : ['http://localhost:5173', 'http://localhost:3000'];

export const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Acceso no permitido por política de CORS'));
    }
  },
  credentials: true
};