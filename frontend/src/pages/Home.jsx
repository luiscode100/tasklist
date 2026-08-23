import { Link } from 'react-router-dom';
import Navbar from '../shared/components/layout/Navbar';
import Footer from '../shared/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="relative flex-1 overflow-hidden">
        <div className="absolute -right-32 top-16 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl" />

        <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
              Tu espacio de trabajo, en orden
            </p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 md:text-7xl">
              Menos ruido.
              <span className="block text-purple-600">Más tareas hechas.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Tasklist reúne tus tareas en un lugar claro para que sepas qué toca hacer,
              avances sin distracciones y cierres el día con una sensación mejor.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/signup"
                className="rounded-lg bg-purple-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-colors hover:bg-purple-700"
              >
                Crear mi espacio gratis
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-purple-300 hover:text-purple-700"
              >
                Ya tengo una cuenta
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              <span>✓ Tareas centralizadas</span>
              <span>✓ Estados claros</span>
              <span>✓ Sin complicaciones</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-purple-200/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Hoy</p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">Bandeja de entrada</h2>
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700">3 tareas</span>
              </div>
              <div className="space-y-1 p-3">
                {[
                  ['Preparar propuesta', 'En progreso', 'bg-amber-50 text-amber-700'],
                  ['Revisar documentación', 'Pendiente', 'bg-slate-100 text-slate-600'],
                  ['Enviar seguimiento', 'Completada', 'bg-emerald-50 text-emerald-700'],
                ].map(([task, status, statusClass], index) => (
                  <div key={task} className="flex items-center gap-3 rounded-xl px-3 py-4 hover:bg-slate-50">
                    <span className={`h-4 w-4 rounded-full border-2 ${index === 2 ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300'}`} />
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-medium ${index === 2 ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{task}</p>
                      <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${statusClass}`}>{status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4 text-xs text-slate-500">
                Un espacio sencillo para avanzar con intención.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}