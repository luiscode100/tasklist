import { Edit2, Trash2 } from 'lucide-react';

export function TaskItem({ task, pending, onStartEdit, onToggleTask, onDeleteTask }) {
  const isCompleted = task.status === 'completada';
  const statusStyles = {
    pendiente: 'bg-slate-100 text-slate-600',
    en_progreso: 'bg-amber-50 text-amber-700',
    completada: 'bg-emerald-50 text-emerald-700',
  };
  const statusLabels = {
    pendiente: 'Pendiente',
    en_progreso: 'En progreso',
    completada: 'Completada',
  };
  const status = task.status || 'pendiente';

  return (
    <div className="group flex items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-slate-50/80 sm:px-5">
      <div className="flex min-w-0 items-start gap-3">
        <input
          type="checkbox"
          checked={isCompleted}
          disabled={pending}
          aria-label={isCompleted ? 'Marcar como pendiente' : 'Marcar como completada'}
          className="mt-1 rounded-full border-slate-300 text-purple-600 focus:ring-0 cursor-pointer h-4 w-4"
          onChange={() => onToggleTask(task)}
        />
        <div className="min-w-0">
          <h4 className={`text-sm font-medium ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            <span className="break-words">{task.title}</span>
          </h4>
          {task.description && (
            <p className="mt-1 break-words text-xs leading-5 text-slate-500">{task.description}</p>
          )}
          <span className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyles[status]}`}>
            {statusLabels[status] || status}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
        <button
          type="button"
          disabled={pending}
          onClick={() => onStartEdit(task)}
          className="text-slate-400 hover:text-purple-600 p-1 rounded transition-colors"
          title="Editar tarea"
        >
          <Edit2 size={15} />
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => onDeleteTask(task.id)}
          className="text-slate-400 hover:text-red-600 p-1 rounded transition-colors"
          title="Eliminar tarea"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
