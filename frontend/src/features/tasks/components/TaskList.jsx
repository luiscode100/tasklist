import { CheckCircle2, PlusCircle } from 'lucide-react';
import { TaskItem } from './TaskItem';

export function TaskList({ tasks, loading, pendingTaskId, onOpenCreateModal, onStartEdit, onToggleTask, onDeleteTask }) {
  if (loading) {
    return (
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Todo al día</h3>
        <p className="text-slate-500 text-sm mt-1 max-w-sm">
          No tienes tareas pendientes aquí. ¡Crea una para comenzar!
        </p>
        <button
          type="button"
          onClick={onOpenCreateModal}
          className="mt-5 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-colors"
        >
          <PlusCircle size={16} />
          <span>Añadir tarea</span>
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-100">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          pending={pendingTaskId === task.id}
          onStartEdit={onStartEdit}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}
