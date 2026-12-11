import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function AdminTablePagination({
  pagination,
  onPageChange,
  onLimitChange,
  pageSizeOptions = [10, 20, 50, 100],
  disabled = false,
}) {
  if (!pagination) {
    return null;
  }

  const {
    page = 1,
    limit = 20,
    total = 0,
    totalPages = 0,
    hasPreviousPage = false,
    hasNextPage = false,
  } = pagination;

  const safeTotalPages = Math.max(totalPages, 1);

  const start = total === 0 ? 0 : (page - 1) * limit + 1;

  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-4 border-t border-border bg-admin-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate">
        {total === 0 ? "0 results" : `Showing ${start}–${end} of ${total}`}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        {onLimitChange && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate">Rows</span>

            <Select
              value={String(limit)}
              onValueChange={(value) => onLimitChange(Number(value))}
              disabled={disabled}
            >
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>

              <SelectContent position="popper">
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <span className="min-w-24 text-center text-sm text-slate">
          Page <strong className="font-semibold text-ink">{page}</strong> of{" "}
          <strong className="font-semibold text-ink">{safeTotalPages}</strong>
        </span>

        <div className="flex gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={disabled || !hasPreviousPage}
            onClick={() => onPageChange?.(page - 1)}
          >
            <ChevronLeft />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={disabled || !hasNextPage}
            onClick={() => onPageChange?.(page + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}

export { AdminTablePagination };
