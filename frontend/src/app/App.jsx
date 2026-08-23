import { AppRouter } from './router';
import { ErrorBoundary } from '../shared/components/feedback/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}
