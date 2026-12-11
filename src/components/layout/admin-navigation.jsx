import { NavLink } from "react-router-dom";

import { adminNavigation } from "@/config/admin-navigation";

function AdminNavigation({ onNavigate }) {
  return (
    <nav aria-label="Primary navigation" className="space-y-6">
      {adminNavigation.map((group) => (
        <div key={group.label}>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {group.label}
          </p>

          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;

              if (!item.enabled) {
                return (
                  <div
                    key={item.path}
                    aria-disabled="true"
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground"
                  >
                    <Icon className="size-4" aria-hidden="true" />

                    <span>{item.label}</span>

                    <span className="ml-auto rounded-full bg-admin-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Soon
                    </span>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-ink text-white shadow-sm [&_svg]:text-white [&_span]:text-white"
                        : "text-slate hover:bg-admin-soft hover:text-ink",
                    ].join(" ")
                  }
                >
                  <Icon className="size-4" aria-hidden="true" />

                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export { AdminNavigation };
