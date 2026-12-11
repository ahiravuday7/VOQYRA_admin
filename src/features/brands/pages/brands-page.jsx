import { ImageIcon, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AdminConfirmDialog } from "@/components/admin-form/admin-confirm-dialog";
import { AdminDataTable } from "@/components/admin-table/admin-data-table";
import { AdminTablePagination } from "@/components/admin-table/admin-table-pagination";
import { AdminTableToolbar } from "@/components/admin-table/admin-table-toolbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrandFormDrawer } from "@/features/brands/components/brand-form-drawer";
import { useBrands, useDeleteBrand, useRestoreBrand } from "@/features/brands/hooks/use-brands";
import { useAdminTableState } from "@/hooks/use-admin-table-state";

const columns = [
  {
    id: "name",
    header: "Brand",
    sortable: true,
    cell: (brand) => (
      <div className="flex min-w-0 items-center gap-3">
        {brand.logo?.url ? (
          <img
            src={brand.logo.url}
            alt={brand.logo.altText || `${brand.name} logo`}
            className="size-10 shrink-0 rounded-md border border-border bg-white object-contain p-1"
          />
        ) : (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-admin-soft text-muted-foreground">
            <ImageIcon className="size-4" aria-hidden="true" />
          </span>
        )}

        <div className="min-w-0">
          <p className="truncate font-semibold">{brand.name}</p>

          <p className="mt-1 truncate text-xs text-slate">{brand.slug}</p>
        </div>
      </div>
    ),
  },

  {
    id: "status",
    header: "Status",
    cell: (brand) => (
      <div className="flex flex-wrap gap-2">
        <Badge variant={brand.status === "active" ? "secondary" : "outline"}>{brand.status}</Badge>

        {brand.isDeleted && <Badge variant="destructive">Deleted</Badge>}
      </div>
    ),
  },

  {
    id: "isFeatured",
    header: "Featured",
    cell: (brand) => (brand.isFeatured ? "Yes" : "No"),
  },

  {
    id: "sortOrder",
    header: "Sort",
    sortable: true,
  },

  {
    id: "updatedAt",
    header: "Updated",
    sortable: true,
    cell: (brand) =>
      brand.updatedAt
        ? new Intl.DateTimeFormat("en-IN", {
            dateStyle: "medium",
          }).format(new Date(brand.updatedAt))
        : "—",
  },
];

function BrandsPage() {
  const [drawerState, setDrawerState] = useState(null);

  const [pendingAction, setPendingAction] = useState(null);

  const table = useAdminTableState({
    defaultLimit: 20,
    defaultSortBy: "sortOrder",
    defaultSortDirection: "asc",
    filterKeys: ["status", "deleted", "isFeatured"],
  });

  const brandsQuery = useBrands(table.queryParams);

  const deleteMutation = useDeleteBrand();

  const restoreMutation = useRestoreBrand();

  const brands = brandsQuery.data?.brands ?? [];

  const deletedFilter = table.filters.deleted || "exclude";

  const backendPagination = brandsQuery.data?.pagination;

  const pagination = backendPagination
    ? {
        page: backendPagination.page,

        limit: backendPagination.limit,

        total: backendPagination.totalItems,

        totalPages: backendPagination.totalPages,

        hasPreviousPage: backendPagination.hasPreviousPage,

        hasNextPage: backendPagination.hasNextPage,
      }
    : null;

  const handleConfirmedAction = async () => {
    if (!pendingAction) {
      return;
    }

    try {
      if (pendingAction.type === "delete") {
        await deleteMutation.mutateAsync(pendingAction.brand.id);

        toast.success("Brand deleted successfully.");
      } else {
        await restoreMutation.mutateAsync(pendingAction.brand.id);

        toast.success("Brand restored successfully.");
      }

      setPendingAction(null);
    } catch (error) {
      toast.error(error?.message ?? "Unable to update brand.");
    }
  };

  return (
    <>
      <header className="mb-8 flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">Catalog</p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Brands</h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
            Manage brand identity, visibility, featured placement and deleted records.
          </p>
        </div>

        <Button
          type="button"
          className="h-9"
          onClick={() =>
            setDrawerState({
              mode: "create",
            })
          }
        >
          <Plus />
          Create brand
        </Button>
      </header>

      <div className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft">
        <AdminTableToolbar
          searchValue={table.search}
          searchPlaceholder="Search brands"
          onSearch={table.setSearch}
          isFetching={brandsQuery.isFetching}
          hasActiveFilters={table.hasActiveFilters}
          onReset={table.reset}
        >
          <Select
            value={table.filters.status || "all"}
            onValueChange={(value) => table.setFilter("status", value === "all" ? "" : value)}
          >
            <SelectTrigger className="h-9 w-36">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>

              <SelectItem value="active">Active</SelectItem>

              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={deletedFilter}
            onValueChange={(value) => table.setFilter("deleted", value === "exclude" ? "" : value)}
          >
            <SelectTrigger className="h-9 w-40">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="exclude">Current</SelectItem>

              <SelectItem value="only">Deleted only</SelectItem>

              <SelectItem value="include">Include deleted</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={table.filters.isFeatured || "all"}
            onValueChange={(value) => table.setFilter("isFeatured", value === "all" ? "" : value)}
          >
            <SelectTrigger className="h-9 w-36">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All featured</SelectItem>

              <SelectItem value="true">Featured</SelectItem>

              <SelectItem value="false">Not featured</SelectItem>
            </SelectContent>
          </Select>
        </AdminTableToolbar>

        <div className="-m-px">
          <AdminDataTable
            columns={columns}
            rows={brands}
            sortBy={table.sortBy}
            sortDirection={table.sortDirection}
            onSort={table.setSort}
            isLoading={brandsQuery.isPending}
            isError={brandsQuery.isError}
            errorMessage={brandsQuery.error?.message}
            onRetry={() => brandsQuery.refetch()}
            emptyTitle="No brands found."
            emptyDescription="Try changing your filters or create a brand."
            getRowActions={(brand) =>
              brand.isDeleted
                ? [
                    {
                      id: "restore",
                      label: "Restore",
                      icon: RotateCcw,
                      onSelect: () =>
                        setPendingAction({
                          type: "restore",
                          brand,
                        }),
                    },
                  ]
                : [
                    {
                      id: "edit",
                      label: "Edit",
                      icon: Pencil,
                      onSelect: () =>
                        setDrawerState({
                          mode: "edit",
                          brandId: brand.id,
                        }),
                    },

                    {
                      id: "delete",
                      label: "Delete",
                      icon: Trash2,
                      variant: "destructive",
                      separatorBefore: true,
                      onSelect: () =>
                        setPendingAction({
                          type: "delete",
                          brand,
                        }),
                    },
                  ]
            }
          />
        </div>

        <AdminTablePagination
          pagination={pagination}
          onPageChange={table.setPage}
          onLimitChange={table.setLimit}
          disabled={brandsQuery.isFetching}
        />
      </div>

      <BrandFormDrawer
        open={Boolean(drawerState)}
        mode={drawerState?.mode ?? "create"}
        brandId={drawerState?.brandId}
        onOpenChange={(open) => {
          if (!open) {
            setDrawerState(null);
          }
        }}
      />

      <AdminConfirmDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) {
            setPendingAction(null);
          }
        }}
        title={pendingAction?.type === "restore" ? "Restore brand?" : "Delete brand?"}
        description={
          pendingAction?.type === "restore"
            ? `Restore "${pendingAction?.brand?.name ?? "brand"}"?`
            : `Soft delete "${pendingAction?.brand?.name ?? "brand"}"? Products using a deleted brand may no longer be publicly available.`
        }
        confirmLabel={pendingAction?.type === "restore" ? "Restore brand" : "Delete brand"}
        confirmingLabel={pendingAction?.type === "restore" ? "Restoring..." : "Deleting..."}
        isConfirming={deleteMutation.isPending || restoreMutation.isPending}
        onConfirm={handleConfirmedAction}
      />
    </>
  );
}

export { BrandsPage };
