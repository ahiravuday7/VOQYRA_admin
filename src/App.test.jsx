import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";

import { useAuthStore } from "@/features/auth/store/auth-store";

import App from "./App";

describe("Admin App", () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: {
        id: "admin-test-user",
        firstName: "Uday",
        lastName: "Ahirav",
        email: "uday@example.com",
        role: "admin",
      },
      isAuthenticated: true,
    });
  });

  it("renders the VOQYRA admin dashboard", () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
        mutations: {
          retry: false,
        },
      },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/"]}>
          <App />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Commerce operations",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Today's operations",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Operational queues",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "View storefront",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("navigation", {
        name: "Primary navigation",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Admin account",
      }),
    ).toBeInTheDocument();
  });
});
