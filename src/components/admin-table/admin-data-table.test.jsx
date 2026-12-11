import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AdminDataTable } from "@/components/admin-table/admin-data-table";

const columns = [
  {
    id: "name",
    header: "Name",
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
  },
];

afterEach(() => {
  cleanup();
});

describe("AdminDataTable", () => {
  it("renders data rows", () => {
    render(
      <AdminDataTable
        columns={columns}
        rows={[
          {
            id: "1",
            name: "Order A",
            status: "pending",
          },
        ]}
      />,
    );

    expect(screen.getByText("Order A")).toBeInTheDocument();

    expect(screen.getByText("pending")).toBeInTheDocument();
  });

  it("shows the empty state", () => {
    render(<AdminDataTable columns={columns} rows={[]} emptyTitle="Nothing here." />);

    expect(screen.getByText("Nothing here.")).toBeInTheDocument();
  });

  it("shows the error state and retries", () => {
    const onRetry = vi.fn();

    render(
      <AdminDataTable columns={columns} isError errorMessage="Request failed." onRetry={onRetry} />,
    );

    expect(screen.getByText("Request failed.")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Try again",
      }),
    );

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("requests sorting", () => {
    const onSort = vi.fn();

    render(
      <AdminDataTable
        columns={columns}
        rows={[
          {
            id: "1",
            name: "Order A",
            status: "pending",
          },
        ]}
        sortBy="status"
        sortDirection="asc"
        onSort={onSort}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Sort by Name",
      }),
    );

    expect(onSort).toHaveBeenCalledWith("name");
  });
});
