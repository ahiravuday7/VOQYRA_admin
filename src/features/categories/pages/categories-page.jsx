import { Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoryFormDrawer } from "@/features/categories/components/category-form-drawer";
import { CategoryTree } from "@/features/categories/components/category-tree";
import {
  useCategories,
  useCategoryTree,
  useDeleteCategory,
  useRestoreCategory,
} from "@/features/categories/hooks/use-categories";
import { useAdminTableState } from "@/hooks/use-admin-table-state";

const columns = [
  {
    id: "name",
    header: "Category",
    sortable: true,
    cell: (category) => (
      <div>
        <p className="font-semibold">{category.name}</p>

        <p className="mt-1 text-xs text-slate">{category.slug}</p>
      </div>
    ),
  },
  {
    id: "status",
    header: "Status",
    cell: (category) => (
      <div className="flex flex-wrap gap-2">
        <Badge variant={category.status === "active" ? "secondary" : "outline"}>
          {category.status}
        </Badge>

        {category.isDeleted && <Badge variant="destructive">Deleted</Badge>}
      </div>
    ),
  },
  {
    id: "level",
    header: "Level",
    sortable: true,
  },
  {
    id: "isFeatured",
    header: "Featured",
    cell: (category) => (category.isFeatured ? "Yes" : "No"),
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
    cell: (category) =>
      category.updatedAt
        ? new Intl.DateTimeFormat("en-IN", {
            dateStyle: "medium",
          }).format(new Date(category.updatedAt))
        : "—",
  },
];

function CategoriesPage() {
  const [drawerState, setDrawerState] = useState(null);

  const [pendingAction, setPendingAction] = useState(null);

  const table = useAdminTableState({
    defaultLimit: 20,
    defaultSortBy: "sortOrder",
    defaultSortDirection: "asc",
    filterKeys: ["status", "deleted", "isFeatured"],
  });

  const categoriesQuery = useCategories(table.queryParams);

  const deletedFilter = table.filters.deleted || "exclude";

  const treeQuery = useCategoryTree(deletedFilter);

  // Parent choices should always
  // use existing non-deleted
  // categories.
  const parentTreeQuery = useCategoryTree("exclude");

  const deleteMutation = useDeleteCategory();

  const restoreMutation = useRestoreCategory();

  const categories = categoriesQuery.data?.categories ?? [];

  const backendPagination = categoriesQuery.data?.pagination;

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
        await deleteMutation.mutateAsync(pendingAction.category.id);

        toast.success("Category deleted successfully.");
      } else {
        await restoreMutation.mutateAsync(pendingAction.category.id);

        toast.success("Category restored successfully.");
      }

      setPendingAction(null);
    } catch (error) {
      if (error?.code === "CATEGORY_HAS_CHILDREN") {
        toast.error(
          `Delete child categories first${
            error?.details?.childCount ? ` (${error.details.childCount} remaining)` : ""
          }.`,
        );

        return;
      }

      toast.error(error?.message ?? "Unable to update category.");
    }
  };

  return (
    <>
      <header className="mb-8 flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">Catalog</p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Categories</h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
            Manage storefront category hierarchy, visibility, ordering and deleted records.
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
          Create category
        </Button>
      </header>

      <Tabs defaultValue="list" className="gap-5">
        <TabsList>
          <TabsTrigger value="list">List</TabsTrigger>

          <TabsTrigger value="tree">Tree</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <div className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft">
            <AdminTableToolbar
              searchValue={table.search}
              searchPlaceholder="Search categories"
              onSearch={table.setSearch}
              isFetching={categoriesQuery.isFetching}
              hasActiveFilters={table.hasActiveFilters}
              onReset={table.reset}
            >
              <Select
                value={table.filters.status || "all"}
                onValueChange={(value) => table.setFilter("status", value === "all" ? "" : value)}
              >
                <SelectTrigger className="h-9 w-36">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>

                  <SelectItem value="active">Active</SelectItem>

                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={deletedFilter}
                onValueChange={(value) =>
                  table.setFilter("deleted", value === "exclude" ? "" : value)
                }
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
                onValueChange={(value) =>
                  table.setFilter("isFeatured", value === "all" ? "" : value)
                }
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
                rows={categories}
                sortBy={table.sortBy}
                sortDirection={table.sortDirection}
                onSort={table.setSort}
                isLoading={categoriesQuery.isPending}
                isError={categoriesQuery.isError}
                errorMessage={categoriesQuery.error?.message}
                onRetry={() => categoriesQuery.refetch()}
                emptyTitle="No categories found."
                emptyDescription="Try changing your filters or create a category."
                getRowActions={(category) =>
                  category.isDeleted
                    ? [
                        {
                          id: "restore",
                          label: "Restore",
                          icon: RotateCcw,
                          onSelect: () =>
                            setPendingAction({
                              type: "restore",
                              category,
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
                              categoryId: category.id,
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
                              category,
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
              disabled={categoriesQuery.isFetching}
            />
          </div>
        </TabsContent>

        <TabsContent value="tree">
          <div className="mb-4 flex justify-end">
            <Select
              value={deletedFilter}
              onValueChange={(value) =>
                table.setFilter("deleted", value === "exclude" ? "" : value)
              }
            >
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="exclude">Current categories</SelectItem>

                <SelectItem value="only">Deleted only</SelectItem>

                <SelectItem value="include">Include deleted</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <CategoryTree
            categories={treeQuery.data?.categories ?? []}
            isLoading={treeQuery.isPending}
            isError={treeQuery.isError}
            errorMessage={treeQuery.error?.message}
          />
        </TabsContent>
      </Tabs>

      <CategoryFormDrawer
        open={Boolean(drawerState)}
        mode={drawerState?.mode ?? "create"}
        categoryId={drawerState?.categoryId}
        parentTree={parentTreeQuery.data?.categories ?? []}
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
        title={pendingAction?.type === "restore" ? "Restore category?" : "Delete category?"}
        description={
          pendingAction?.type === "restore"
            ? `Restore "${pendingAction?.category?.name ?? "category"}"? Its parent must already be restored.`
            : `Soft delete "${pendingAction?.category?.name ?? "category"}"? Categories with existing child categories cannot be deleted.`
        }
        confirmLabel={pendingAction?.type === "restore" ? "Restore category" : "Delete category"}
        confirmingLabel={pendingAction?.type === "restore" ? "Restoring..." : "Deleting..."}
        isConfirming={deleteMutation.isPending || restoreMutation.isPending}
        onConfirm={handleConfirmedAction}
      />
    </>
  );
}

export { CategoriesPage };
