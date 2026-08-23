export function TaskModal({
  isOpen,
  mode = 'create',
  title,
  formTitle,
  onChangeTitle,
  formDescription,
  onChangeDescription,
  formStatus,
  onChangeStatus,
  onClose,
  onSubmit,
  submitLabel,
  isSubmitting = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-950/10">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-600">Tasklist</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            type="text"
            value={formTitle}
            onChange={(e) => onChangeTitle(e.target.value)}
            placeholder="Nombre de la tarea"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-purple-500 focus:bg-white"
            autoFocus
            required
          />

          <textarea
            value={formDescription}
            onChange={(e) => onChangeDescription(e.target.value)}
            placeholder="Descripción (opcional)"
            rows="2"
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-purple-500 focus:bg-white"
          />

          {mode === 'edit' && (
            <select
              value={formStatus}
              onChange={(e) => onChangeStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:border-purple-500"
            >
              <option value="pendiente">Pendiente</option>
              <option value="en_progreso">En progreso</option>
              <option value="completada">Completada</option>
            </select>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-1.5 text-xs font-medium bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              {isSubmitting ? 'Guardando...' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
