"use client";

interface LandingPageProps {
  onStartAccess: () => void;
}

export default function LandingPage({ onStartAccess }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100">
      {/* Barra de navegación */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-emerald-400" />
            <span className="font-bold text-xl tracking-tight text-white">
              Baq<span className="text-emerald-400">Logistics</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#problema" className="hover:text-white transition">Problemática</a>
            <a href="#solucion" className="hover:text-white transition">Motor de Rutas</a>
            <a href="#arquitectura" className="hover:text-white transition">Infraestructura</a>
          </nav>
          <button
            onClick={onStartAccess}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition cursor-pointer"
          >
            Acceder al Panel
          </button>
        </div>
      </header>

      {/* Hero principal */}
      <main className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              SaaS B2B • Logística Urbana en Barranquilla
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Enrutamiento inteligente a prueba de{" "}
              <span className="text-emerald-400">arroyos y congestiones</span>.
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Deja de coordinar tus entregas por WhatsApp. BaqLogistics monitorea
              tu flota en tiempo real y recalcula rutas automáticamente ante
              alertas pluviales y bloqueos viales en el Caribe colombiano.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onStartAccess}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-lg transition cursor-pointer"
              >
                Ingresar a la Plataforma
              </button>
              <a
                href="#solucion"
                className="border border-slate-700 hover:border-slate-500 text-slate-200 px-6 py-3 rounded-lg font-medium transition"
              >
                Conocer Funcionalidades
              </a>
            </div>
          </div>

          {/* Tarjeta de vista previa */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-semibold text-slate-200">
                Monitor Pluvial en Vivo — Barranquilla
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
                2 Alertas Activas
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-slate-950 border border-red-500/30 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-red-400">Arroyo Calle 72 con Cra 54</p>
                  <p className="text-xs text-slate-400">Caudal alto • Desvío aplicado por Cra 58</p>
                </div>
                <span className="text-xs font-mono text-red-300">BLOQUEADO</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-500/30 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-emerald-400">Corredor Vía 40 – Zona Industrial</p>
                  <p className="text-xs text-slate-400">Tráfico fluido • 14 unidades en ruta</p>
                </div>
                <span className="text-xs font-mono text-emerald-300">ÓPTIMO</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tarjetas de valor */}
        <section id="solucion" className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-xl space-y-2">
            <h3 className="font-bold text-lg text-white">Desvío Dinámico</h3>
            <p className="text-sm text-slate-400">
              Recálculo instantáneo de trayectos al detectar lluvias fuertes o arroyos peligrosos.
            </p>
          </div>
          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-xl space-y-2">
            <h3 className="font-bold text-lg text-white">Trazabilidad B2B</h3>
            <p className="text-sm text-slate-400">
              Visibilidad exacta del estado de cada pedido y tiempos estimados de arribo para clientes.
            </p>
          </div>
          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-xl space-y-2">
            <h3 className="font-bold text-lg text-white">Alta Disponibilidad AWS</h3>
            <p className="text-sm text-slate-400">
              Desplegado sobre Balanceador de Carga y Auto Scaling Multi-AZ para operación continua.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        BaqLogistics © 2026 • Ingeniería de Sistemas — Universidad de la Costa (CUC)
      </footer>
    </div>
  );
}