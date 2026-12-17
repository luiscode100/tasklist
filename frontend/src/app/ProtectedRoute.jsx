// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { token, loading } = useAuth();

  // Mientras verifica el token guardado en localStorage, no mostramos nada o mostramos un spinner
  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Cargando...</div>;
  }

  // Si no hay token, lo mandamos al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, renderiza la ruta hija (Practica / Dashboard)
  return <Outlet />;
}