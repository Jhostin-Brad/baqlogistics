"use client";

import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import AccessControl from "@/components/AccessControl";
import FleetDashboard from "@/components/FleetDashboard";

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
      <FleetDashboard
        operatorEmail={operatorEmail}
        onLogout={() => {
          setOperatorEmail("");
          setView("landing");
        }}
      />
    );
  }

  return <LandingPage onStartAccess={() => setView("auth")} />;
}