import { Navigate, Route, Routes } from "react-router-dom";

import { LoginPage } from "@/features/auth/pages/login-page";
import { AdminRoute } from "@/app/router/admin-route";
import { DashboardPage } from "@/features/dashboard/pages/dashboard-page";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<AdminRoute />}>
        <Route path="/" element={<DashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
