"use client";

import { useState } from "react";
import ArroyoAlertPanel, { ArroyoZone } from "@/components/ArroyoAlertPanel";

interface FleetDashboardProps {
  operatorEmail: string;
  onLogout: () => void;
}

interface BaseVehicle {
  id: string;
  plate: string;
  driver: string;
  zone: string;
  normalRoute: string;
  normalEta: string;
}

const BASE_FLEET: BaseVehicle[] = [
  {
    id: "VH-01",
    plate: "WXY-412",
    driver: "Carlos Mendoza",
    zone: "Norte — Alto Prado",
    normalRoute: "Cra 51B → Calle 84",
    normalEta: "12 min",
  },
  {
    id: "VH-02",
    plate: "KLM-890",
    driver: "Andrés Pertuz",
    zone: "Centro — Calle 72",
    normalRoute: "Calle 72 → Cra 54",
    normalEta: "11 min",
  },
  {
    id: "VH-03",
    plate: "TRQ-205",
    driver: "Luisana Barrios",
    zone: "Vía 40 — Zona Industrial",
    normalRoute: "Corredor Portuario → Las Flores",
    normalEta: "8 min",
  },
  {
    id: "VH-04",
    plate: "PQR-771",
    driver: "Jorge Cantillo",
    zone: "Sur — Circunvalar",
    normalRoute: "Av. Murillo → Cra 21",
    normalEta: "14 min",
  },
];

const INITIAL_ARROYOS: ArroyoZone[] = [
  {
    id: "ARR-72",
    name: "Arroyo Calle 72 con Cra 54",
    sector: "Norte-Centro",
    severity: "Crítico",
    detourRoute: "Desvío Cra 58 → Calle 76",
    affectedVehicleId: "VH-02",
    active: true,
  },
  {
    id: "ARR-84",
    name: "Arroyo Calle 84 con Cra 51B",
    sector: "Alto Prado",
    severity: "Crítico",
    detourRoute: "Desvío Cra 49C → Calle 82",
    affectedVehicleId: "VH-01",
    active: false,
  },
  {
    id: "ARR-21",
    name: "Arroyo La 21 con Av. Murillo",
    sector: "Sur-Oriente",
    severity: "Moderado",
    detourRoute: "Desvío Calle 45 → Cra 14",
    affectedVehicleId: "VH-04",
    active: false,
  },
];

export default function FleetDashboard({
  operatorEmail,
  onLogout,
}: FleetDashboardProps) {
  const [arroyos, setArroyos] = useState<ArroyoZone[]>(INITIAL_ARROYOS);
  const [statusFilter, setStatusFilter] = useState<
    "Todos" | "En Ruta" | "Desviado por Arroyo"
  >("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleArroyo = (id: string) => {
    setArroyos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

  const computedFleet = BASE_FLEET.map((vehicle) => {
    const activeAlert = arroyos.find(
      (a) => a.active && a.affectedVehicleId === vehicle.id
    );
    if (activeAlert) {
      return {
        ...vehicle,
        route: `${activeAlert.detourRoute} (Evitando ${activeAlert.name})`,
        status: "Desviado por Arroyo" as const,
        eta: "+7 min (Recalculado)",
      };
    }
    return {
      ...vehicle,
      route: vehicle.normalRoute,
      status: "En Ruta" as const,
      eta: vehicle.normalEta,
    };
  });

  const filteredFleet = computedFleet.filter((v) => {
    const matchesStatus =
      statusFilter === "Todos" || v.status === statusFilter;
    const query = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !query ||
      v.driver.toLowerCase().includes(query) ||
      v.plate.toLowerCase().includes(query) ||
      v.zone.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const reroutedCount = computedFleet.filter(
    (v) => v.status === "Desviado por Arroyo"
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span className="font-bold text-lg text-white">
            Baq<span className="text-emerald-400">Logistics</span>{" "}
            <span className="text-xs font-normal text-slate-400">
              | Centro de Despacho
            </span>
          </span>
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
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Unidades Activas</p>
            <p className="text-3xl font-extrabold text-white mt-1">
              {computedFleet.length}
            </p>
            <p className="text-xs text-emerald-400 mt-1">Operando en Barranquilla</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Desvíos por Arroyo</p>
            <p className="text-3xl font-extrabold text-amber-400 mt-1">
              {reroutedCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Recálculo automático aplicado
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className="text-xs text-slate-400 uppercase">Cumplimiento SLA</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">98.4%</p>
            <p className="text-xs text-slate-400 mt-1">Entregas a tiempo hoy</p>
          </div>
        </section>

        <ArroyoAlertPanel arroyos={arroyos} onToggleArroyo={toggleArroyo} />

        <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-base text-white">
                Monitoreo de Flota en Tiempo Real
              </h2>
              <span className="text-xs text-slate-400">
                Mostrando {filteredFleet.length} de {computedFleet.length} unidades
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar placa, conductor o zona..."
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as "Todos" | "En Ruta" | "Desviado por Arroyo"
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-emerald-400"
              >
                <option value="Todos">Todos los estados</option>
                <option value="En Ruta">En Ruta</option>
                <option value="Desviado por Arroyo">Desviado por Arroyo</option>
              </select>
            </div>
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
                {filteredFleet.map((v) => (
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
                            : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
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