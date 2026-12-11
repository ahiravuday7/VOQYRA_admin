import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

function AdminTableSortButton({ label, active = false, direction = "asc", onClick }) {
  const Icon = !active ? ArrowUpDown : direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <button
      type="button"
      onClick={onClick}
      className="-ml-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-left font-semibold text-muted-foreground transition-colors hover:bg-admin-soft hover:text-ink"
      aria-label={
        active
          ? `Sort ${label} ${direction === "asc" ? "descending" : "ascending"}`
          : `Sort by ${label}`
      }
    >
      <span>{label}</span>

      <Icon className="size-3.5" aria-hidden="true" />
    </button>
  );
}

export { AdminTableSortButton };
