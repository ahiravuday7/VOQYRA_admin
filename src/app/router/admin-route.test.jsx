import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import { AdminRoute } from "@/app/router/admin-route";
import { useAuthStore } from "@/features/auth/store/auth-store";

function renderAdminRoute() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/login" element={<div>Admin login</div>} />

        <Route element={<AdminRoute />}>
          <Route path="/" element={<div>Admin dashboard</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
});

describe("AdminRoute", () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
    });
  });

  it("redirects unauthenticated users to login", () => {
    renderAdminRoute();

    expect(screen.getByText("Admin login")).toBeInTheDocument();
  });

  it("rejects authenticated customer accounts", () => {
    useAuthStore.setState({
      user: {
        id: "customer-1",
        role: "customer",
      },
      isAuthenticated: true,
    });

    renderAdminRoute();

    expect(screen.getByText("Admin login")).toBeInTheDocument();

    expect(screen.queryByText("Admin dashboard")).not.toBeInTheDocument();
  });

  it("allows authenticated administrators", () => {
    useAuthStore.setState({
      user: {
        id: "admin-1",
        role: "admin",
      },
      isAuthenticated: true,
    });

    renderAdminRoute();

    expect(screen.getByText("Admin dashboard")).toBeInTheDocument();
  });
});
