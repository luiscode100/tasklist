import { AppRouter } from './router';
import { ErrorBoundary } from '../shared/components/error/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}
