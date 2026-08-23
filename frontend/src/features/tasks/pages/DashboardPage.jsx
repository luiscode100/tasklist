import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTaskManager } from '../hooks/useTaskManager';
import { TaskSidebar } from '../components/TaskSidebar';
import { TaskList } from '../components/TaskList';
import { TaskModal } from '../components/TaskModal';
import { InlineError } from '../../../shared/components/feedback/InlineError';

export default function DashboardPage() {
  const {
    user,
    tasks,
    title,
    setTitle,
    description,
    setDescription,
    loading,
    error,
    handleCreateTask,
    handleDeleteTask,
    handleUpdateTask,
    handleToggleTask,
    pendingTaskId,
    isCreating,
    clearError,
    logout,
  } = useTaskManager();

  const [activeTab, setActiveTab] = useState('inbox');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState('pendiente');

  const onSubmitTask = async (e) => {
    e.preventDefault();
    await handleCreateTask(e);
    setShowTaskModal(false);
  };

  const onStartEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditStatus(task.status || 'pendiente');
  };

  const onSubmitEdit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    await handleUpdateTask(editingTask.id, {
      title: editTitle,
      description: editDescription,
      status: editStatus,
    });

    setEditingTask(null);
  };

  return (
    <div className="flex h-screen bg-white text-slate-800 font-sans overflow-hidden">
      <TaskSidebar
        user={user}
        tasksCount={tasks.length}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenCreateModal={() => setShowTaskModal(true)}
        onLogout={logout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/30 md:hidden"
        />
      )}

      <main className="min-w-0 flex-1 overflow-y-auto bg-white px-4 py-5 sm:px-10 sm:py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label={isSidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
                onClick={() => setIsSidebarOpen((open) => !open)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 md:hidden"
              >
                {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              <h1 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {activeTab === 'inbox' ? 'Bandeja de entrada' : activeTab}
              </h1>
            </div>
            <span className="shrink-0 text-xs font-medium text-slate-400">{tasks.length} tareas</span>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">Tu espacio de trabajo</p>
              <p className="mt-1 text-xs text-slate-500">Mantén el foco en lo que sigue.</p>
            </div>
            <span className="hidden rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
              Vista general
            </span>
          </div>

          <InlineError message={error} onDismiss={clearError} />

          <TaskList
            tasks={tasks}
            loading={loading}
            pendingTaskId={pendingTaskId}
            onOpenCreateModal={() => setShowTaskModal(true)}
            onStartEdit={onStartEdit}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </main>

      <TaskModal
        isOpen={showTaskModal}
        mode="create"
        title="Nueva tarea"
        formTitle={title}
        onChangeTitle={setTitle}
        formDescription={description}
        onChangeDescription={setDescription}
        onClose={() => setShowTaskModal(false)}
        onSubmit={onSubmitTask}
        submitLabel="Añadir tarea"
        isSubmitting={isCreating}
      />

      <TaskModal
        isOpen={Boolean(editingTask)}
        mode="edit"
        title="Editar tarea"
        formTitle={editTitle}
        onChangeTitle={setEditTitle}
        formDescription={editDescription}
        onChangeDescription={setEditDescription}
        formStatus={editStatus}
        onChangeStatus={setEditStatus}
        onClose={() => setEditingTask(null)}
        onSubmit={onSubmitEdit}
        submitLabel="Guardar cambios"
        isSubmitting={pendingTaskId === editingTask?.id}
      />
    </div>
  );
}
