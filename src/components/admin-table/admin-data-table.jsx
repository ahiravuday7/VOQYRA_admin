import { AlertTriangle, Inbox } from "lucide-react";

import { AdminRowActions } from "@/components/admin-table/admin-row-actions";
import { AdminTableSortButton } from "@/components/admin-table/admin-table-sort-button";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function AdminDataTable({
  columns,
  rows = [],
  getRowKey = (row) => row.id,
  sortBy,
  sortDirection = "asc",
  onSort,
  getRowActions,
  isLoading = false,
  isError = false,
  errorMessage = "Unable to load data.",
  onRetry,
  emptyTitle = "No results found.",
  emptyDescription = "There is no data to display.",
  loadingRows = 5,
}) {
  const hasActions = Boolean(getRowActions);

  const columnCount = columns.length + (hasActions ? 1 : 0);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft">
      <Table>
        <TableHeader className="bg-admin-soft/70">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => {
              const sortKey = column.sortKey ?? column.id;

              const active = sortBy === sortKey;

              return (
                <TableHead
                  key={column.id}
                  className={column.headerClassName}
                  aria-sort={
                    column.sortable
                      ? active
                        ? sortDirection === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined
                  }
                >
                  {column.sortable ? (
                    <AdminTableSortButton
                      label={column.header}
                      active={active}
                      direction={sortDirection}
                      onClick={() => onSort?.(sortKey)}
                    />
                  ) : (
                    column.header
                  )}
                </TableHead>
              );
            })}

            {hasActions && (
              <TableHead className="w-12 text-right">
                <span className="sr-only">Actions</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading &&
            Array.from({
              length: loadingRows,
            }).map((_, rowIndex) => (
              <TableRow key={`loading-${rowIndex}`} className="hover:bg-transparent">
                {Array.from({
                  length: columnCount,
                }).map((__, columnIndex) => (
                  <TableCell key={`loading-${rowIndex}-${columnIndex}`}>
                    <Skeleton className="h-5 w-full max-w-32" />
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {!isLoading && isError && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columnCount} className="py-14">
                <div className="mx-auto flex max-w-md flex-col items-center text-center">
                  <span className="flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <AlertTriangle className="size-5" aria-hidden="true" />
                  </span>

                  <p className="mt-4 font-semibold">Something went wrong.</p>

                  <p className="mt-1 text-sm leading-6 text-slate">{errorMessage}</p>

                  {onRetry && (
                    <Button type="button" variant="outline" className="mt-4" onClick={onRetry}>
                      Try again
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}

          {!isLoading && !isError && rows.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columnCount} className="py-14">
                <div className="mx-auto flex max-w-md flex-col items-center text-center">
                  <span className="flex size-10 items-center justify-center rounded-full bg-admin-soft text-slate">
                    <Inbox className="size-5" aria-hidden="true" />
                  </span>

                  <p className="mt-4 font-semibold">{emptyTitle}</p>

                  <p className="mt-1 text-sm leading-6 text-slate">{emptyDescription}</p>
                </div>
              </TableCell>
            </TableRow>
          )}

          {!isLoading &&
            !isError &&
            rows.map((row) => (
              <TableRow key={getRowKey(row)}>
                {columns.map((column) => (
                  <TableCell key={column.id} className={column.className}>
                    {column.cell ? column.cell(row) : row[column.accessorKey ?? column.id]}
                  </TableCell>
                ))}

                {hasActions && (
                  <TableCell className="text-right">
                    <AdminRowActions
                      actions={getRowActions(row) ?? []}
                      ariaLabel={`Open actions for ${
                        row.name ?? row.orderNumber ?? row.id ?? "row"
                      }`}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  );
}

export { AdminDataTable };
