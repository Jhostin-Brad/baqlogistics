"use client";

import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import AccessControl from "@/components/AccessControl";

export default function Home() {
  const [view, setView] = useState<"landing" | "auth" | "dashboard">("landing");
  const [operatorEmail, setOperatorEmail] = useState("");

  if (view === "auth") {
    return (
      <AccessControl
        onAuthenticated={(email) => {
          setOperatorEmail(email);
          setView("dashboard");
        }}
        onBackToLanding={() => setView("landing")}
      />
    );
  }

  if (view === "dashboard") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6">
        <h1 className="text-2xl font-bold text-emerald-400">
          Sesión iniciada como {operatorEmail}
        </h1>
        <p className="text-slate-400 text-sm">Panel de flota cargando en PR #5...</p>
        <button
          onClick={() => setView("landing")}
          className="px-4 py-2 rounded-lg bg-slate-800 text-sm hover:bg-slate-700"
        >
          Cerrar sesión
        </button>
      </div>
    );
  }

  return <LandingPage onStartAccess={() => setView("auth")} />;
}