import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Acceso denegado: Token no proporcionado' });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // Guarda los datos del usuario (id, email) en req.user
    next(); // Continúa hacia el controlador
  } catch (error) {
    return res.status(403).json({ message: 'Token inválido o expirado' });
  }
};