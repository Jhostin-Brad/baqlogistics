"use client";

import { useState } from "react";

interface AccessControlProps {
  onAuthenticated: (operatorEmail: string) => void;
  onBackToLanding: () => void;
}

export default function AccessControl({
  onAuthenticated,
  onBackToLanding,
}: AccessControlProps) {
  const [email, setEmail] = useState("despacho@baqlogistics.co");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("Ingresa un correo corporativo válido.");
      return;
    }
    if (accessCode.trim().toUpperCase() !== "BAQ-2026") {
      setError("Código de acceso inválido. Usa el código institucional BAQ-2026.");
      return;
    }
    setError("");
    onAuthenticated(cleanEmail);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-2xl">
        <div className="space-y-2 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Control de Acceso Seguro
          </span>
          <h2 className="text-2xl font-bold text-white">
            Iniciar Sesión en BaqLogistics
          </h2>
          <p className="text-sm text-slate-400">
            Ingresa tus credenciales de despachador para gestionar la flota.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Correo Corporativo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="usuario@empresa.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Código de Acceso Operativo
            </label>
            <input
              type="password"
              value={accessCode}
              onChange={(e) => {
                setAccessCode(e.target.value);
                if (error) setError("");
              }}
              placeholder="Ingrese su código de acceso"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-400"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Código demo para evaluación:{" "}
              <span className="font-mono text-emerald-400">BAQ-2026</span>
            </p>
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm transition cursor-pointer"
          >
            Acceder al Dashboard
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onBackToLanding}
            className="text-xs text-slate-400 hover:text-white transition cursor-pointer"
          >
            ← Volver a la página principal
          </button>
        </div>
      </div>
    </div>
  );
}