"use client";

export interface ArroyoZone {
  id: string;
  name: string;
  sector: string;
  severity: "Crítico" | "Moderado";
  detourRoute: string;
  affectedVehicleId: string;
  active: boolean;
}

interface ArroyoAlertPanelProps {
  arroyos: ArroyoZone[];
  onToggleArroyo: (id: string) => void;
}

export default function ArroyoAlertPanel({
  arroyos,
  onToggleArroyo,
}: ArroyoAlertPanelProps) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-base text-white">
            Simulador de Alertas Pluviales y Arroyos (Barranquilla)
          </h2>
          <p className="text-xs text-slate-400">
            Activa o desactiva un arroyo para recalcular automáticamente las rutas de la flota.
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Motor Hidrológico Activo
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {arroyos.map((arroyo) => (
          <div
            key={arroyo.id}
            className={`p-4 rounded-xl border transition flex flex-col justify-between gap-4 ${
              arroyo.active
                ? "bg-red-950/20 border-red-500/40"
                : "bg-slate-950 border-slate-800"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-400">{arroyo.sector}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                    arroyo.active
                      ? "bg-red-500/20 text-red-300"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {arroyo.active ? `ALERTA (${arroyo.severity})` : "VÍA DESPEJADA"}
                </span>
              </div>
              <h3 className="font-bold text-sm text-white">{arroyo.name}</h3>
              <p className="text-xs text-slate-400">
                Desvío asignado: <span className="text-slate-200">{arroyo.detourRoute}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleArroyo(arroyo.id)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition cursor-pointer ${
                arroyo.active
                  ? "bg-slate-800 hover:bg-slate-700 text-slate-200"
                  : "bg-amber-500 hover:bg-amber-400 text-slate-950"
              }`}
            >
              {arroyo.active ? "Desactivar Alerta" : "Simular Arroyo Activo"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}