import { Search, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function AdminTableSearch({ initialValue, searchPlaceholder, onSearch, isFetching }) {
  const [searchInput, setSearchInput] = useState(initialValue);

  const handleSubmit = (event) => {
    event.preventDefault();

    onSearch?.(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput("");
    onSearch?.("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-1 gap-2 lg:max-w-md">
      <div className="relative flex-1">
        <Search
          className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />

        <Input
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder={searchPlaceholder}
          className="h-9 pl-9 pr-9"
          aria-label="Search table"
        />

        {searchInput && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm text-muted-foreground transition-colors hover:text-ink"
            aria-label="Clear search"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <Button type="submit" variant="outline" className="h-9" disabled={isFetching}>
        Search
      </Button>
    </form>
  );
}

function AdminTableToolbar({
  searchValue = "",
  searchPlaceholder = "Search...",
  onSearch,
  children,
  hasActiveFilters = false,
  onReset,
  isFetching = false,
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-border bg-admin-surface p-4 lg:flex-row lg:items-center">
      <AdminTableSearch
        key={searchValue}
        initialValue={searchValue}
        searchPlaceholder={searchPlaceholder}
        onSearch={onSearch}
        isFetching={isFetching}
      />

      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}

      {hasActiveFilters && onReset && (
        <Button
          type="button"
          variant="ghost"
          className="h-9 self-start lg:self-auto"
          onClick={onReset}
        >
          <X />
          Reset
        </Button>
      )}
    </div>
  );
}

export { AdminTableToolbar };
