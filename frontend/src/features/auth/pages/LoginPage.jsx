import { Link } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';
import { AuthLayout } from '../../../shared/components/layout/AuthLayout';
import { LoginForm } from '../components/LoginForm';

export default function LoginPage() {
  const loginState = useLogin();

  return (
    <AuthLayout
      title="¡Bienvenido de nuevo!"
      subtitle="Por favor, introduce tus datos para acceder"
      error={loginState.error}
      footer={
        <p className="text-center text-xs text-gray-900">
          ¿No tienes una cuenta?{' '}
          <Link to="/signup" className="font-semibold text-purple-500 hover:underline">
            Regístrate gratis
          </Link>
        </p>
      }
    >
      <LoginForm {...loginState} />
    </AuthLayout>
  );
}