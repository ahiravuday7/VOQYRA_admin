import { Eye } from "lucide-react";
import { useMemo } from "react";
import { toast } from "sonner";

import { AdminDataTable } from "@/components/admin-table/admin-data-table";
import { AdminTablePagination } from "@/components/admin-table/admin-table-pagination";
import { AdminTableToolbar } from "@/components/admin-table/admin-table-toolbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAdminTableState } from "@/hooks/use-admin-table-state";

const previewRows = [
  {
    id: "1",
    orderNumber: "ORD-26001",
    customer: "Aarav Shah",
    status: "pending",
    total: 4980,
  },
  {
    id: "2",
    orderNumber: "ORD-26002",
    customer: "Meera Joshi",
    status: "processing",
    total: 2890,
  },
  {
    id: "3",
    orderNumber: "ORD-26003",
    customer: "Kabir Patil",
    status: "shipped",
    total: 7250,
  },
  {
    id: "4",
    orderNumber: "ORD-26004",
    customer: "Isha Mehta",
    status: "delivered",
    total: 3499,
  },
  {
    id: "5",
    orderNumber: "ORD-26005",
    customer: "Rohan Desai",
    status: "processing",
    total: 6190,
  },
  {
    id: "6",
    orderNumber: "ORD-26006",
    customer: "Anaya Kulkarni",
    status: "pending",
    total: 1799,
  },
];

const columns = [
  {
    id: "orderNumber",
    header: "Order",
    sortable: true,
    cell: (row) => <span className="font-semibold">{row.orderNumber}</span>,
  },
  {
    id: "customer",
    header: "Customer",
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
    sortable: true,
    cell: (row) => (
      <span className="inline-flex rounded-full bg-admin-soft px-2.5 py-1 text-xs font-semibold capitalize text-slate">
        {row.status}
      </span>
    ),
  },
  {
    id: "total",
    header: "Total",
    sortable: true,
    className: "font-semibold",
    cell: (row) =>
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(row.total),
  },
];

function AdminTableSystemPreview() {
  const table = useAdminTableState({
    defaultLimit: 5,
    defaultSortBy: "orderNumber",
    defaultSortDirection: "asc",
    filterKeys: ["status"],
  });

  const filteredRows = useMemo(() => {
    const search = table.search.trim().toLowerCase();

    const status = table.filters.status;

    const rows = previewRows.filter((row) => {
      const matchesSearch =
        !search ||
        row.orderNumber.toLowerCase().includes(search) ||
        row.customer.toLowerCase().includes(search);

      const matchesStatus = !status || row.status === status;

      return matchesSearch && matchesStatus;
    });

    return [...rows].sort((first, second) => {
      const key = table.sortBy;

      const firstValue = first[key];

      const secondValue = second[key];

      const comparison =
        typeof firstValue === "number" && typeof secondValue === "number"
          ? firstValue - secondValue
          : String(firstValue).localeCompare(String(secondValue));

      return table.sortDirection === "asc" ? comparison : -comparison;
    });
  }, [table.filters.status, table.search, table.sortBy, table.sortDirection]);

  const total = filteredRows.length;

  const totalPages = Math.ceil(total / table.limit);

  const rows = filteredRows.slice((table.page - 1) * table.limit, table.page * table.limit);

  const pagination = {
    page: table.page,
    limit: table.limit,
    total,
    totalPages,
    hasPreviousPage: table.page > 1,
    hasNextPage: table.page < totalPages,
  };

  return (
    <section className="mt-10">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Foundation
        </p>

        <h2 className="mt-1 text-xl font-semibold">Table system preview</h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
          Shared search, filtering, sorting, pagination and row actions used by upcoming admin
          management pages.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft">
        <AdminTableToolbar
          searchValue={table.search}
          searchPlaceholder="Search order or customer"
          onSearch={table.setSearch}
          hasActiveFilters={table.hasActiveFilters}
          onReset={table.reset}
        >
          <Select
            value={table.filters.status || "all"}
            onValueChange={(value) => table.setFilter("status", value === "all" ? "" : value)}
          >
            <SelectTrigger className="h-9 w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>

              <SelectItem value="pending">Pending</SelectItem>

              <SelectItem value="processing">Processing</SelectItem>

              <SelectItem value="shipped">Shipped</SelectItem>

              <SelectItem value="delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </AdminTableToolbar>

        <div className="-m-px">
          <AdminDataTable
            columns={columns}
            rows={rows}
            sortBy={table.sortBy}
            sortDirection={table.sortDirection}
            onSort={table.setSort}
            getRowActions={(row) => [
              {
                id: "view",
                label: "View order",
                icon: Eye,
                onSelect: () => toast.info(`Preview ${row.orderNumber}`),
              },
            ]}
            emptyTitle="No matching orders."
            emptyDescription="Try changing your search or filters."
          />
        </div>

        <AdminTablePagination
          pagination={pagination}
          onPageChange={table.setPage}
          onLimitChange={table.setLimit}
          pageSizeOptions={[5, 10, 20]}
        />
      </div>
    </section>
  );
}

export { AdminTableSystemPreview };
