import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const segmentLabels = {
  products: "Products",
  categories: "Categories",
  brands: "Brands",
  collections: "Collections",
  "size-guides": "Size guides",
  orders: "Orders",
  returns: "Returns",
  replacements: "Replacements",
  inventory: "Inventory",
  payments: "Payments",
};

function formatSegment(segment) {
  if (segmentLabels[segment]) {
    return segmentLabels[segment];
  }

  if (/^[a-f\d]{24}$/i.test(segment)) {
    return "Details";
  }

  return decodeURIComponent(segment)
    .replaceAll("-", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function AdminBreadcrumbs() {
  const { pathname } = useLocation();

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return (
      <nav aria-label="Breadcrumb">
        <span className="text-sm font-medium text-ink">Dashboard</span>
      </nav>
    );
  }

  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
      <Link to="/" className="shrink-0 text-slate transition-colors hover:text-ink">
        Dashboard
      </Link>

      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join("/")}`;

        const isLast = index === segments.length - 1;

        return (
          <div key={path} className="flex min-w-0 items-center gap-1.5">
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />

            {isLast ? (
              <span className="truncate font-medium text-ink">{formatSegment(segment)}</span>
            ) : (
              <Link to={path} className="truncate text-slate transition-colors hover:text-ink">
                {formatSegment(segment)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export { AdminBreadcrumbs };
