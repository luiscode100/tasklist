import { Link } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="relative z-10 mx-auto flex h-20 w-full max-w-7xl items-center justify-between border-b border-white/5 px-6">
      <Link
        to="/"
        aria-label="Ir al inicio"
        className="flex items-center gap-2 text-slate-950 transition-colors hover:text-purple-700"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 text-white shadow-sm shadow-purple-600/20">
          <ClipboardCheck size={16} strokeWidth={2.4} />
        </span>
        <span className="font-bold tracking-tight">Tasklist</span>
      </Link>

      <div className="flex items-center gap-2 text-sm font-medium text-slate-600 sm:gap-4">
        <Link to="/login" className="rounded-md px-3 py-1.5 transition-colors hover:bg-gray-200">Log in</Link>
        <Link to="/signup" className="rounded-lg bg-purple-600 px-3 py-1.5 text-white shadow-lg shadow-purple-600/20 transition-all hover:bg-purple-700">Sign Up</Link>
      </div>
    </header>
  );
}