import { AlertTriangle, Folder } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

function CategoryTreeNode({ category, depth = 0 }) {
  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
        style={{
          paddingLeft: `${16 + depth * 24}px`,
        }}
      >
        <Folder className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />

        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{category.name}</p>

          <p className="mt-0.5 truncate text-xs text-slate">{category.slug}</p>
        </div>

        <Badge variant={category.status === "active" ? "secondary" : "outline"}>
          {category.status}
        </Badge>

        {category.isDeleted && <Badge variant="destructive">Deleted</Badge>}

        {category.isOrphaned && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-warning">
            <AlertTriangle className="size-3.5" />
            Orphaned
          </span>
        )}
      </div>

      {(category.children ?? []).map((child) => (
        <CategoryTreeNode key={child.id} category={child} depth={depth + 1} />
      ))}
    </div>
  );
}

function CategoryTree({ categories = [], isLoading = false, isError = false, errorMessage }) {
  if (isLoading) {
    return (
      <div className="space-y-3 rounded-lg border border-border bg-admin-surface p-5">
        {Array.from({
          length: 5,
        }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-6 text-sm text-destructive">
        {errorMessage ?? "Unable to load category tree."}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-admin-surface p-10 text-center">
        <p className="font-semibold">No categories found.</p>

        <p className="mt-1 text-sm text-slate">
          Create your first category to start the hierarchy.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-admin-surface shadow-soft">
      {categories.map((category) => (
        <CategoryTreeNode key={category.id} category={category} />
      ))}
    </div>
  );
}

export { CategoryTree };
