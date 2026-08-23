import { Inbox, LogOut, PlusCircle, UserRound } from 'lucide-react';

export function TaskSidebar({
  user,
  tasksCount,
  activeTab,
  onTabChange,
  onOpenCreateModal,
  onLogout,
  isOpen,
  onClose,
}) {
  const navItems = [
    { id: 'inbox', label: 'Bandeja de entrada', icon: Inbox, showCount: true },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-72 transform flex-col justify-between border-r border-slate-200 bg-slate-50 p-3 select-none transition-transform duration-200 md:static md:z-auto md:w-64 md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div>
        <div className="flex items-center gap-2.5 p-2 mb-3">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
              {user?.email ? user.email.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">Perfil</span>
              <span className="block text-sm font-semibold text-slate-800 truncate">
                {user?.email?.split('@')[0] || 'Usuario'}
              </span>
            </div>
          </div>
          <UserRound size={15} className="ml-auto text-slate-400 shrink-0" />
        </div>

        <button
          onClick={() => {
            onClose();
            onOpenCreateModal();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-purple-600 font-medium text-sm rounded-lg hover:bg-purple-50 transition-colors mb-3"
        >
          <PlusCircle size={18} />
          <span>Añadir tarea</span>
        </button>

        <nav className="space-y-0.5">
          {navItems.map(({ id, label, icon: Icon, showCount }) => (
            <button
              key={id}
              onClick={() => {
                onTabChange(id);
                onClose();
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                activeTab === id
                  ? 'bg-purple-50 text-purple-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={18}
                  className={activeTab === id ? 'text-purple-600' : 'text-slate-500'}
                />
                <span>{label}</span>
              </div>
              {showCount && (
                <span className="text-xs text-slate-400 font-medium">{tasksCount}</span>
              )}
            </button>
          ))}
        </nav>
      </div>

      <button
        onClick={() => {
          onClose();
          onLogout();
        }}
        className="flex items-center gap-2.5 px-3 py-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
      >
        <LogOut size={16} />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  );
}
