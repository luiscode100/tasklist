
const defaultOrigins = process.env.NODE_ENV === 'production'
  ? ['https://tasklist-gamma-nine.vercel.app']
  : ['http://localhost:5173', 'http://localhost:3000'];

const envOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = envOrigins.length > 0 ? envOrigins : defaultOrigins;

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