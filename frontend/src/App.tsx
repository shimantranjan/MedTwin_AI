import { Navigate, Route, Routes } from "react-router-dom";

import { AppShell } from "./layouts/AppShell";
import { AIWorkflowPage } from "./pages/AIWorkflowPage";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EmergencyMonitoringPage } from "./pages/EmergencyMonitoringPage";
import { LandingPage } from "./pages/LandingPage";
import { PatientTwinPage } from "./pages/PatientTwinPage";
import { SettingsPage } from "./pages/SettingsPage";
import { SimulationCenterPage } from "./pages/SimulationCenterPage";

export function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route element={<AppShell />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/patient-twin" element={<PatientTwinPage />} />
        <Route path="/simulation" element={<SimulationCenterPage />} />
        <Route path="/workflow" element={<AIWorkflowPage />} />
        <Route path="/emergency" element={<EmergencyMonitoringPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

