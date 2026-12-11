import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuthStore } from "@/features/auth/store/auth-store";

function AdminRoute() {
  const location = useLocation();

  const user = useAuthStore((state) => state.user);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  const role = String(user?.role ?? "")
    .trim()
    .toLowerCase();

  if (role !== "admin") {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          reason: "admin-access-required",
        }}
      />
    );
  }

  return <Outlet />;
}

export { AdminRoute };
