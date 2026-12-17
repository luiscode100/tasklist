export function InlineError({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
    >
      <span>{message}</span>
      {onDismiss && (
        <button type="button" onClick={onDismiss} className="font-medium hover:underline">
          Cerrar
        </button>
      )}
    </div>
  );
}