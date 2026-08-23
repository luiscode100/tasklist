import { Link } from 'react-router-dom';
import { AuthLayout } from '../../../shared/components/layout/AuthLayout';
import { useLogin } from '../hooks/useLogin';

export default function LoginPage() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    isSubmitting,
    handleSubmit,
  } = useLogin();

  return (
    <AuthLayout
      title="¡Bienvenido de nuevo!"
      subtitle="Por favor, introduce tus datos para acceder"
      error={error}
      footer={
        <p className="text-center text-xs text-gray-900">
          ¿No tienes una cuenta?{' '}
          <Link to="/signup" className="font-semibold text-purple-500 hover:underline">
            Regístrate gratis
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
            required
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-sm font-medium text-slate-700">Contraseña</label>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Introduce tu contraseña"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
            required
          />
        </div>

        <div className="flex items-center">
          <input type="checkbox" id="remember" className="h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500" />
          <label htmlFor="remember" className="ml-2 text-xs text-slate-500 select-none">
            Recordar mi sesión en este equipo
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-colors hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Cargando...' : 'Iniciar sesión'}
        </button>
      </form>
    </AuthLayout>
  );
}
