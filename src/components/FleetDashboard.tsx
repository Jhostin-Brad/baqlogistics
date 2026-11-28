"use client";

import { useState } from "react";

interface FleetDashboardProps {
  operatorEmail: string;
  onLogout: () => void;
}

interface Vehicle {
  id: string;
  plate: string;
  driver: string;
  zone: string;
  route: string;
  status: "En Ruta" | "Desviado por Arroyo" | "Entregado";
  eta: string;
}

const INITIAL_FLEET: Vehicle[] = [
  {
    id: "VH-01",
    plate: "WXY-412",
    driver: "Carlos Mendoza",
    zone: "Norte — Alto Prado",
    route: "Cra 51B → Calle 84",
    status: "En Ruta",
    eta: "12 min",
  },
  {
    id: "VH-02",
    plate: "KLM-890",
    driver: "Andrés Pertuz",
    zone: "Centro — Calle 72",
    route: "Desvío Cra 58 (Evitando Arroyo Cra 54)",
    status: "Desviado por Arroyo",
    eta: "19 min",
  },
  {
    id: "VH-03",
    plate: "TRQ-205",
    driver: "Luisana Barrios",
    zone: "Vía 40 — Zona Industrial",
    route: "Corredor Portuario → Las Flores",
    status: "En Ruta",
    eta: "8 min",
  },
  {
    id: "VH-04",
    plate: "PQR-771",
    driver: "Jorge Cantillo",
    zone: "Sur — Circunvalar",
    route: "Av. Murillo → Alameda del Río",
    status: "Entregado",
    eta: "Completado",
  },
];

export default function FleetDashboard({
  operatorEmail,
  onLogout,
}: FleetDashboardProps) {
  const [fleet] = useState<Vehicle[]>(INITIAL_FLEET);

  const activeCount = fleet.filter((v) => v.status !== "Entregado").length;
  const reroutedCount = fleet.filter((v) => v.status === "Desviado por Arroyo").length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Barra superior del panel */}
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-bold text-lg text-white">
              Baq<span className="text-emerald-400">Logistics</span>{" "}
              <span className="text-xs font-normal text-slate-400">| Centro de Despacho</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 hidden sm:inline">
              Operador: <strong className="text-slate-200">{operatorEmail}</strong>
            </span>
            <button
              onClick={onLogout}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-300 border border-slate-700 text-xs font-medium transition cursor-pointer"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Métricas KPI */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Unidades Activas</p>
            <p className="text-3xl font-extrabold text-white mt-1">{activeCount}</p>
            <p className="text-xs text-emerald-400 mt-1">Operando en Barranquilla</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Desvíos por Arroyo</p>
            <p className="text-3xl font-extrabold text-amber-400 mt-1">{reroutedCount}</p>
            <p className="text-xs text-slate-400 mt-1">Recálculo automático aplicado</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Cumplimiento SLA</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">98.4%</p>
            <p className="text-xs text-slate-400 mt-1">Entregas a tiempo hoy</p>
          </div>
        </section>

        {/* Tabla de monitoreo de flota */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="font-bold text-base text-white">
              Monitoreo de Flota en Tiempo Real
            </h2>
            <span className="text-xs text-slate-400">Actualización GPS activa</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950/60 text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3">Unidad</th>
                  <th className="px-6 py-3">Conductor</th>
                  <th className="px-6 py-3">Sector</th>
                  <th className="px-6 py-3">Ruta Asignada</th>
                  <th className="px-6 py-3">Estado</th>
                  <th className="px-6 py-3">ETA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {fleet.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-800/40">
                    <td className="px-6 py-4 font-mono text-xs text-emerald-400">
                      {v.id} ({v.plate})
                    </td>
                    <td className="px-6 py-4 font-medium text-white">{v.driver}</td>
                    <td className="px-6 py-4 text-slate-300">{v.zone}</td>
                    <td className="px-6 py-4 text-slate-300">{v.route}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          v.status === "Desviado por Arroyo"
                            ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            : v.status === "En Ruta"
                            ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                            : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{v.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}