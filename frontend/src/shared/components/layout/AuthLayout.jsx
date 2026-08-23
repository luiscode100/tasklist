import Navbar from './Navbar';
import { ClipboardCheck, Sparkles } from 'lucide-react';

export function AuthLayout({ title, subtitle, error, children, footer }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-12">
        <div className="absolute -right-32 top-12 h-80 w-80 rounded-full bg-purple-200/50 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />

        <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 shadow-lg shadow-purple-900/30">
                <ClipboardCheck size={22} />
              </div>
              <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">Tasklist</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight">Un lugar claro para avanzar.</h1>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                Organiza lo importante, reduce el ruido y convierte tus pendientes en progreso.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Sparkles size={16} className="text-purple-300" />
              <span>Simple por diseño. Útil cada día.</span>
            </div>
          </aside>

          <section className="p-7 sm:p-10">
            <div className="mb-8 lg:hidden">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white shadow-sm shadow-purple-600/20">
                <ClipboardCheck size={22} />
              </div>
            </div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">{title}</h2>
              {subtitle && <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>}
            </div>
            {error && (
              <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}
            {children}
            {footer && <div className="mt-8 border-t border-slate-100 pt-6">{footer}</div>}
          </section>
        </div>
      </main>

    </div>
  );
}
